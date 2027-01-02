import { existsSync } from "node:fs";
import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { createDb } from "../src/lib/db.js";
import { hashPassword } from "../src/modules/auth/password.js";
import { createRequireAuth } from "../src/modules/auth/session.js";

if (existsSync(".env")) process.loadEnvFile(".env");
const url = process.env.TEST_DATABASE_URL;

// These tests delete rows, so refuse to run against the real database.
const target = (value: string) => new URL(value).host.replace("-pooler", "") + new URL(value).pathname;
if (url && process.env.DATABASE_URL && target(url) === target(process.env.DATABASE_URL)) {
  throw new Error("TEST_DATABASE_URL points at the same database as DATABASE_URL.");
}

describe.skipIf(!url)("authentication", () => {
  const db = createDb(url ?? "");
  const origin = "http://localhost:5173";
  // A new app per test gives each test its own rate limit counter.
  const build = () =>
    createApp({
      db,
      checkDb: async () => 1,
      logLevel: "silent",
      requireAuth: createRequireAuth(db),
      allowedOrigins: [origin],
      secureCookies: false,
    });
  const login = { email: "admin@example.com", password: "correct-horse-battery" };
  const admin = "/api/v1/admin/events";

  beforeEach(async () => {
    await db.user.deleteMany();
    await db.user.create({
      data: { name: "Admin", email: login.email, role: "admin", passwordHash: await hashPassword(login.password) },
    });
  });
  afterAll(async () => {
    await db.user.deleteMany();
    await db.$disconnect();
  });

  it("blocks admin routes without a valid session", async () => {
    const app = build();
    await request(app).get(admin).expect(401);
    await request(app).get(admin).set("Cookie", "csec_session=forged").expect(401);
    await request(app).get("/api/v1/auth/me").expect(401);
  });

  it("signs in, reaches admin routes and signs out", async () => {
    const agent = request.agent(build());
    const res = await agent.post("/api/v1/auth/login").send(login).expect(200);
    expect(res.headers["set-cookie"][0]).toMatch(/HttpOnly/);
    expect(res.body.user).not.toHaveProperty("passwordHash");
    await agent.get(admin).expect(200);

    const cookie = res.headers["set-cookie"][0].split(";")[0];
    await agent.post("/api/v1/auth/logout").expect(204);
    // The old cookie must be dead on the server, not just cleared in the browser.
    await request(build()).get(admin).set("Cookie", cookie).expect(401);
  });

  it("rejects expired sessions and disabled users", async () => {
    const agent = request.agent(build());
    await agent.post("/api/v1/auth/login").send(login).expect(200);
    await db.user.updateMany({ data: { isActive: false } });
    await agent.get(admin).expect(401);
    await db.user.updateMany({ data: { isActive: true } });
    await db.session.updateMany({ data: { expiresAt: new Date(0) } });
    await agent.get(admin).expect(401);
  });

  it("refuses writes from unknown origins", async () => {
    const app = build();
    await request(app).post("/api/v1/auth/login").set("Origin", "https://evil.example").send(login).expect(403);
    await request(app).post("/api/v1/auth/login").set("Origin", origin).send(login).expect(200);
  });

  it("gives one answer for bad credentials and then rate limits", async () => {
    const app = build();
    const wrong = { ...login, password: "nope" };
    const a = await request(app).post("/api/v1/auth/login").send(wrong).expect(401);
    const b = await request(app).post("/api/v1/auth/login").send({ ...wrong, email: "who@example.com" }).expect(401);
    expect(a.body).toEqual(b.body);
    for (let i = 0; i < 3; i++) await request(app).post("/api/v1/auth/login").send(wrong).expect(401);
    await request(app).post("/api/v1/auth/login").send(login).expect(429);
  });
});
