import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { AppError } from "../../lib/errors.js";
import { parse } from "../../lib/validate.js";
import { hashPassword, verifyPassword } from "./password.js";
import { createRequireAuth, hashToken, readToken } from "./session.js";

const schema = z
  .object({ currentPassword: z.string().min(1).max(200), newPassword: z.string().min(12).max(200) })
  .refine((v) => v.currentPassword !== v.newPassword, {
    message: "must differ from the current password",
    path: ["newPassword"],
  });

export function changePasswordRouter(db: PrismaClient) {
  const router = Router();

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, _res, next) => next(new AppError(429, "RATE_LIMITED", "Too many attempts. Try again later.")),
  });

  router.post("/change-password", limiter, createRequireAuth(db), async (req, res) => {
    const { currentPassword, newPassword } = parse(schema, req.body);
    const user = await db.user.findUniqueOrThrow({ where: { id: res.locals.user.id } });

    // 400, not 401: the session is still valid, only the typed password is wrong.
    if (!(await verifyPassword(user.passwordHash, currentPassword))) {
      throw new AppError(400, "VALIDATION_ERROR", "Current password is incorrect.");
    }

    await db.$transaction([
      db.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(newPassword) } }),
      // Sign out every other device and keep this one.
      db.session.deleteMany({ where: { userId: user.id, tokenHash: { not: hashToken(readToken(req) ?? "") } } }),
    ]);
    res.status(204).end();
  });

  return router;
}
