import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import type { Upload } from "../src/modules/uploads/cloudinary.js";

const url = "/api/v1/admin/uploads";
const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
const fake: Upload = async (_file, folder) => ({
  url: `https://example.com/${folder}.png`,
  width: 10,
  height: 10,
  sizeBytes: 10,
});
const build = (upload?: Upload) =>
  createApp({ checkDb: async () => 1, logLevel: "silent", upload, requireAuth: (_req, _res, next) => next() });
const send = (file: Buffer, folder = "events", upload: Upload | undefined = fake) =>
  request(build(upload)).post(url).field("folder", folder).attach("file", file, "photo.png");

describe("image uploads", () => {
  it("accepts a real image", async () => {
    const res = await send(png).expect(201);
    expect(res.body.url).toBe("https://example.com/events.png");
  });

  it("rejects disguised files and unknown folders", async () => {
    await send(Buffer.from("<script>alert(1)</script>")).expect(400);
    await send(png, "../secrets").expect(400);
  });

  it("rejects files over 5 MB", async () => {
    await send(Buffer.concat([png, Buffer.alloc(5 * 1024 * 1024)])).expect(413);
  });

  it("reports when uploads are not configured", async () => {
    await request(build()).post(url).expect(503);
  });

  it("does not exist without an auth guard", async () => {
    await request(createApp({ checkDb: async () => 1, logLevel: "silent" })).post(url).expect(404);
  });
});
