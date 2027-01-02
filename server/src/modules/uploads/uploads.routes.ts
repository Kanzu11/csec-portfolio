import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { AppError } from "../../lib/errors.js";
import { parse } from "../../lib/validate.js";
import type { Upload } from "./cloudinary.js";

const bodySchema = z.object({ folder: z.enum(["events", "projects"]) });

/** Reads the file's first bytes: the name and content type sent by a browser can be faked. */
const isImage = (file: Buffer) =>
  file.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ||
  file.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ||
  (file.toString("latin1", 0, 4) === "RIFF" && file.toString("latin1", 8, 12) === "WEBP");

export function uploadsRouter(upload?: Upload) {
  const router = Router();
  const receive = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 5 },
  }).single("file");

  router.post("/", (req, res, next) => {
    if (!upload) throw new AppError(503, "UPLOADS_UNAVAILABLE", "Image uploads are not configured.");

    receive(req, res, async (err: unknown) => {
      try {
        if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
          throw new AppError(413, "PAYLOAD_TOO_LARGE", "Images must be 5 MB or smaller.");
        }
        if (err) throw new AppError(400, "VALIDATION_ERROR", "Invalid upload.");

        const { folder } = parse(bodySchema, req.body ?? {});
        if (!req.file || !isImage(req.file.buffer)) {
          throw new AppError(400, "VALIDATION_ERROR", "Send a JPEG, PNG or WebP image in the 'file' field.");
        }
        res.status(201).json(await upload(req.file.buffer, folder));
      } catch (error) {
        next(error);
      }
    });
  });

  return router;
}
