import { randomUUID } from "node:crypto";
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { AppError } from "../../lib/errors.js";
import { parse } from "../../lib/validate.js";
import type { Notify } from "./notify.js";

const status = z.enum(["new", "contacted", "archived"]);

const createSchema = z.object({
  name: z.string().trim().min(2).max(100),
  organization: z.string().trim().min(2).max(150),
  email: z.union([z.email().max(200), z.literal("")]).optional(),
  interest: z.string().trim().min(2).max(100),
  note: z.string().trim().max(2000).default(""),
});
const listQuery = z.object({ status: status.optional() });
const updateSchema = z
  .object({ status, internalNotes: z.string().trim().max(2000) })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "send at least one field");

export function inquiriesRouters(db: PrismaClient, notify?: Notify) {
  const publicRouter = Router();
  const adminRouter = Router();

  const limiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, _res, next) => next(new AppError(429, "RATE_LIMITED", "Too many requests. Try again later.")),
  });

  publicRouter.post("/", limiter, async (req, res) => {
    // Honeypot: bots fill the hidden field. Answer as if it worked, save nothing.
    if (req.body?.website) {
      res.status(201).json({ id: randomUUID(), status: "new", createdAt: new Date() });
      return;
    }

    const input = parse(createSchema, req.body);
    const inquiry = await db.inquiry.create({ data: { ...input, email: input.email || null } });

    // The inquiry is already saved, so a failed email must not fail the request.
    if (notify) {
      try {
        await notify(inquiry);
        await db.inquiry.update({ where: { id: inquiry.id }, data: { notifiedAt: new Date() } });
      } catch (err) {
        req.log.error({ err }, "Inquiry notification failed");
      }
    }

    res.status(201).json({ id: inquiry.id, status: inquiry.status, createdAt: inquiry.createdAt });
  });

  adminRouter.get("/", async (req, res) => {
    const where = parse(listQuery, req.query);
    res.json(await db.inquiry.findMany({ where, orderBy: { createdAt: "desc" } }));
  });

  adminRouter.patch("/:id", async (req, res) => {
    const data = parse(updateSchema, req.body);
    const { id } = req.params;
    if (!(await db.inquiry.findUnique({ where: { id } }))) {
      throw new AppError(404, "NOT_FOUND", "Inquiry not found.");
    }
    res.json(await db.inquiry.update({ where: { id }, data }));
  });

  return { publicRouter, adminRouter };
}
