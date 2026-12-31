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

describe.skipIf(!url)("projects API", () => {
  const db = createDb(url ?? "");
  const options = { db, checkDb: async () => 1, logLevel: "silent" };
  const app = createApp({ ...options, requireAuth: (_req, _res, next) => next() });
  const admin = "/api/v1/admin/projects";
  const valid = { title: "CampusFix", division: "Development", status: "CAMPUS OPERATIONS" };

  const create = async (extra = {}) => (await request(app).post(admin).send({ ...valid, ...extra })).body;
  const publish = (id: string) => request(app).post(`${admin}/${id}/publish`).expect(200);
  const publicList = async (query = "") => (await request(app).get(`/api/v1/projects${query}`)).body;

  beforeEach(async () => {
    await db.project.deleteMany();
  });
  afterAll(async () => {
    await db.project.deleteMany();
    await db.$disconnect();
  });

  it("keeps admin routes off without an auth guard", async () => {
    await request(createApp(options)).get(admin).expect(404);
  });

  it("rejects bad links, divisions and long stacks", async () => {
    const res = await request(app)
      .post(admin)
      .send({ ...valid, division: "Sales", href: "http://x.com", stack: Array(11).fill("a") });
    expect(res.status).toBe(400);
    expect(res.body.error.details.map((d: { field: string }) => d.field)).toEqual(["division", "stack", "href"]);
  });

  it("lists featured projects first and filters by division", async () => {
    const a = await create();
    const b = await create({ title: "Meri AI", division: "AI and Data", featured: true });
    await publish(a.id);
    await publish(b.id);
    expect((await publicList()).map((p: { title: string }) => p.title)).toEqual(["Meri AI", "CampusFix"]);
    expect(await publicList("?division=Development")).toHaveLength(1);
  });

  it("holds edits as a draft until published", async () => {
    const { id } = await create({ stack: ["React"] });
    await publish(id);
    await request(app).patch(`${admin}/${id}`).send({ stack: ["Node.js"] });
    expect((await publicList())[0].stack).toEqual(["React"]);
    await publish(id);
    expect((await publicList())[0].stack).toEqual(["Node.js"]);
  });

  it("reorders, imports without publishing, and deletes", async () => {
    const a = await create();
    const b = await create({ title: "Qesem" });
    await request(app).put(`${admin}/reorder`).send({ orderedIds: [b.id, a.id] }).expect(204);
    const res = await request(app).post(`${admin}/import`).send({ projects: [{ id: "x1", ...valid }] });
    expect(res.body).toEqual({ created: 1, updated: 0 });
    expect(await publicList()).toEqual([]);
    await request(app).delete(`${admin}/${a.id}`).expect(204);
  });
});
