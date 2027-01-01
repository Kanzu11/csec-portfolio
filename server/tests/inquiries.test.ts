import { existsSync } from "node:fs";
import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { createDb } from "../src/lib/db.js";

if (existsSync(".env")) process.loadEnvFile(".env");
const url = process.env.TEST_DATABASE_URL;

// These tests delete rows, so refuse to run against the real database.
const target = (value: string) => new URL(value).host.replace("-pooler", "") + new URL(value).pathname;
if (url && process.env.DATABASE_URL && target(url) === target(process.env.DATABASE_URL)) {
  throw new Error("TEST_DATABASE_URL points at the same database as DATABASE_URL.");
}

describe.skipIf(!url)("inquiries API", () => {
  const db = createDb(url ?? "");
  const options = { db, checkDb: async () => 1, logLevel: "silent" };
  // A new app per test gives each test its own rate limit counter.
  const build = (notify?: () => Promise<void>) =>
    createApp({ ...options, notify, requireAuth: (_req, _res, next) => next() });
  const valid = { name: "Abebe Kebede", organization: "Acme Labs", interest: "Mentor a division" };
  const admin = "/api/v1/admin/inquiries";

  beforeEach(async () => {
    await db.inquiry.deleteMany();
  });
  afterAll(async () => {
    await db.inquiry.deleteMany();
    await db.$disconnect();
  });

  it("saves, notifies and lets an admin follow up", async () => {
    let sent = 0;
    const app = build(async () => void sent++);
    const res = await request(app).post("/api/v1/inquiries").send(valid).expect(201);
    expect(res.body).toMatchObject({ status: "new" });
    expect(sent).toBe(1);

    await request(app).patch(`${admin}/${res.body.id}`).send({ status: "contacted" }).expect(200);
    const list = (await request(app).get(`${admin}?status=contacted`)).body;
    expect(list).toHaveLength(1);
    expect(list[0].notifiedAt).not.toBeNull();
  });

  it("still saves when the email fails", async () => {
    const app = build(async () => Promise.reject(new Error("down")));
    await request(app).post("/api/v1/inquiries").send(valid).expect(201);
    expect(await db.inquiry.count({ where: { notifiedAt: null } })).toBe(1);
  });

  it("silently drops honeypot submissions", async () => {
    await request(build()).post("/api/v1/inquiries").send({ ...valid, website: "spam" }).expect(201);
    expect(await db.inquiry.count()).toBe(0);
  });

  it("validates input and limits repeat requests", async () => {
    const app = build();
    await request(app).post("/api/v1/inquiries").send({ name: "" }).expect(400);
    for (let i = 0; i < 4; i++) await request(app).post("/api/v1/inquiries").send(valid).expect(201);
    const res = await request(app).post("/api/v1/inquiries").send(valid).expect(429);
    expect(res.body.error.code).toBe("RATE_LIMITED");
  });

  it("keeps the inbox private without an auth guard", async () => {
    await request(createApp(options)).get(admin).expect(404);
  });
});
