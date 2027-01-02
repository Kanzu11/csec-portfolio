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

describe.skipIf(!url)("user management", () => {
  const db = createDb(url ?? "");
  const password = "correct-horse-battery";
  const users = "/api/v1/admin/users";
  const build = () =>
    createApp({
      db,
      checkDb: async () => 1,
      logLevel: "silent",
      requireAuth: createRequireAuth(db),
      secureCookies: false,
    });

  const addUser = async (email: string, role = "officer") =>
    db.user.create({ data: { name: "Person", email, role, passwordHash: await hashPassword(password) } });
  const signIn = async (email: string, secret = password) => {
    const agent = request.agent(build());
    await agent.post("/api/v1/auth/login").send({ email, password: secret }).expect(200);
    return agent;
  };

  beforeEach(async () => {
    await db.user.deleteMany();
  });
  afterAll(async () => {
    await db.user.deleteMany();
    await db.$disconnect();
  });

  it("is closed to officers and signed-out visitors", async () => {
    await addUser("officer@example.com");
    const officer = await signIn("officer@example.com");
    await officer.get(users).expect(403);
    await request(build()).get(users).expect(401);
  });

  it("lets an admin add users without exposing hashes", async () => {
    await addUser("admin@example.com", "admin");
    const admin = await signIn("admin@example.com");
    const body = { name: "New Officer", email: "New@Example.com", password };

    const res = await admin.post(users).send(body).expect(201);
    expect(res.body).toMatchObject({ email: "new@example.com", role: "officer" });
    await admin.post(users).send(body).expect(409);
    await admin.post(users).send({ ...body, email: "b@example.com", password: "short" }).expect(400);
    expect(JSON.stringify((await admin.get(users)).body)).not.toContain("argon2");
  });

  it("signs a user out when disabled or reset", async () => {
    await addUser("admin@example.com", "admin");
    const { id } = await addUser("officer@example.com");
    const admin = await signIn("admin@example.com");

    const officer = await signIn("officer@example.com");
    await admin.patch(`${users}/${id}`).send({ password: "another-long-password" }).expect(200);
    await officer.get("/api/v1/auth/me").expect(401);

    const again = await signIn("officer@example.com", "another-long-password");
    await admin.patch(`${users}/${id}`).send({ isActive: false }).expect(200);
    await again.get("/api/v1/auth/me").expect(401);
  });

  it("protects the last admin, even from simultaneous requests", async () => {
    const a = await addUser("a@example.com", "admin");
    const first = await signIn("a@example.com");
    await first.patch(`${users}/${a.id}`).send({ isActive: false }).expect(409);

    const b = await addUser("b@example.com", "admin");
    const second = await signIn("b@example.com");
    await Promise.all([
      first.patch(`${users}/${b.id}`).send({ role: "officer" }),
      second.patch(`${users}/${a.id}`).send({ role: "officer" }),
    ]);
    expect(await db.user.count({ where: { role: "admin", isActive: true } })).toBe(1);
  });

  it("changes a password and ends other sessions", async () => {
    await addUser("officer@example.com");
    const here = await signIn("officer@example.com");
    const elsewhere = await signIn("officer@example.com");
    const change = (currentPassword: string) =>
      here.post("/api/v1/auth/change-password").send({ currentPassword, newPassword: "a-brand-new-password" });

    await change("wrong").expect(400);
    await change(password).expect(204);
    await here.get("/api/v1/auth/me").expect(200);
    await elsewhere.get("/api/v1/auth/me").expect(401);
    await signIn("officer@example.com", "a-brand-new-password");
  });
});
