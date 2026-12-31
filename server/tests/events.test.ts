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

describe.skipIf(!url)("events API", () => {
  const db = createDb(url ?? "");
  const options = { db, checkDb: async () => 1, logLevel: "silent" };
  const app = createApp({ ...options, requireAuth: (_req, _res, next) => next() });
  const admin = "/api/v1/admin/events";
  const valid = { title: "Systems Clinic", kind: "upcoming", label: "WORKSHOP" };

  const create = async (extra = {}) => (await request(app).post(admin).send({ ...valid, ...extra })).body;
  const publicList = async () => (await request(app).get("/api/v1/events")).body;

  beforeEach(async () => {
    await db.event.deleteMany();
  });
  afterAll(async () => {
    await db.event.deleteMany();
    await db.$disconnect();
  });

  it("keeps admin routes off without an auth guard", async () => {
    const res = await request(createApp(options)).get(admin);
    expect(res.status).toBe(404);
  });

  it("validates input", async () => {
    const res = await request(app).post(admin).send({ ...valid, title: "a", image: "javascript:alert(1)" });
    expect(res.status).toBe(400);
    expect(res.body.error.details.map((d: { field: string }) => d.field)).toEqual(["title", "image"]);
  });

  it("hides new events until published", async () => {
    const event = await create({ date: "2027-02-14" });
    expect(event.dateLabel).toBe("14 February 2027");
    expect(await publicList()).toEqual([]);

    await request(app).post(`${admin}/${event.id}/publish`).expect(200);
    const [live] = await publicList();
    expect(live.title).toBe("Systems Clinic");
    expect(live).not.toHaveProperty("hasDraft");
  });

  it("holds edits to a published event as a draft", async () => {
    const { id } = await create();
    await request(app).post(`${admin}/${id}/publish`);

    const edited = await request(app).patch(`${admin}/${id}`).send({ title: "New title" });
    expect(edited.body).toMatchObject({ title: "New title", hasDraft: true });
    expect((await publicList())[0].title).toBe("Systems Clinic");

    await request(app).post(`${admin}/${id}/discard-draft`);
    await request(app).patch(`${admin}/${id}`).send({ title: "Final title" });
    await request(app).post(`${admin}/${id}/publish`);
    expect((await publicList())[0].title).toBe("Final title");
  });

  it("applies visibility immediately and keeps a custom date label", async () => {
    const { id } = await create({ dateLabel: "Annual Flagship" });
    await request(app).post(`${admin}/${id}/publish`);
    expect((await publicList())[0].dateLabel).toBe("Annual Flagship");

    await request(app).patch(`${admin}/${id}`).send({ visible: false });
    expect(await publicList()).toEqual([]);
  });

  it("reorders only with a complete list, then deletes", async () => {
    const a = await create();
    const b = await create({ title: "Second" });
    await request(app).put(`${admin}/reorder`).send({ orderedIds: [b.id] }).expect(400);
    await request(app).put(`${admin}/reorder`).send({ orderedIds: [b.id, a.id] }).expect(204);
    expect((await request(app).get(admin)).body.map((e: { id: string }) => e.id)).toEqual([b.id, a.id]);

    await request(app).delete(`${admin}/${a.id}`).expect(204);
    await request(app).delete(`${admin}/${a.id}`).expect(404);
  });

  it("imports without publishing", async () => {
    const res = await request(app).post(`${admin}/import`).send({ events: [{ id: "x1", ...valid }] });
    expect(res.body).toEqual({ created: 1, updated: 0 });
    expect(await publicList()).toEqual([]);
  });
});
