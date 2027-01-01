import { Router, type CookieOptions } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { AppError } from "../../lib/errors.js";
import { parse } from "../../lib/validate.js";
import { hashPassword, verifyPassword } from "./password.js";
import { COOKIE_NAME, SESSION_MS, createRequireAuth, hashToken, newToken, readToken } from "./session.js";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(200),
});

export function authRouter(db: PrismaClient, secureCookies: boolean) {
  const router = Router();
  const cookie: CookieOptions = { httpOnly: true, secure: secureCookies, sameSite: "lax", path: "/api" };
  // Checked when the email is unknown, so response time does not reveal which emails exist.
  const dummyHash = hashPassword(newToken());

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, _res, next) => next(new AppError(429, "RATE_LIMITED", "Too many attempts. Try again later.")),
  });

  router.post("/login", limiter, async (req, res) => {
    const { email, password } = parse(loginSchema, req.body);
    const user = await db.user.findUnique({ where: { email } });
    const matches = await verifyPassword(user?.passwordHash ?? (await dummyHash), password);
    if (!user || !matches || !user.isActive) {
      throw new AppError(401, "UNAUTHORIZED", "Incorrect email or password.");
    }

    const token = newToken();
    await db.session.deleteMany({ where: { userId: user.id, expiresAt: { lte: new Date() } } });
    await db.session.create({
      data: { userId: user.id, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + SESSION_MS) },
    });

    res.cookie(COOKIE_NAME, token, { ...cookie, maxAge: SESSION_MS });
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });

  router.post("/logout", async (req, res) => {
    const token = readToken(req);
    if (token) await db.session.deleteMany({ where: { tokenHash: hashToken(token) } });
    res.clearCookie(COOKIE_NAME, cookie);
    res.status(204).end();
  });

  router.get("/me", createRequireAuth(db), (_req, res) => {
    res.json({ user: res.locals.user });
  });

  return router;
}
