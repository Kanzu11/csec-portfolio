import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { loadConfig } from "../src/config.js";

const app = (checkDb: () => Promise<unknown> = async () => 1) =>
  createApp({ checkDb, logLevel: "silent" });

describe("foundation", () => {
  it("reports a connected database", async () => {
    const res = await request(app()).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok", db: "connected" });
  });

  it("returns 503 when the database is down", async () => {
    const res = await request(app(async () => Promise.reject(new Error("down")))).get("/api/v1/health");
    expect(res.status).toBe(503);
    expect(res.body.db).toBe("disconnected");
  });

  it("uses the error envelope for unknown routes", async () => {
    const res = await request(app()).get("/api/v1/nope");
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe("NOT_FOUND");
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await request(app())
      .post("/api/v1/health")
      .set("Content-Type", "application/json")
      .send("{bad");
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("names missing variables without leaking values", () => {
    expect(() => loadConfig({ DATABASE_URL: "secret-value" })).toThrow(/DATABASE_URL/);
    expect(() => loadConfig({ DATABASE_URL: "secret-value" })).not.toThrow(/secret-value/);
  });
});
