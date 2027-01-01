import { createHash, randomBytes } from "node:crypto";
import type { Request, RequestHandler } from "express";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { AppError } from "../../lib/errors.js";

export const COOKIE_NAME = "csec_session";
export const SESSION_MS = 8 * 60 * 60 * 1000;

export const newToken = () => randomBytes(32).toString("base64url");
/** Only the hash is stored, so a leaked database cannot be used to sign in. */
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export const readToken = (req: Request) =>
  req.headers.cookie
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`))
    ?.slice(COOKIE_NAME.length + 1);

export function createRequireAuth(db: PrismaClient): RequestHandler {
  return async (req, res, next) => {
    const token = readToken(req);
    const session = token
      ? await db.session.findUnique({ where: { tokenHash: hashToken(token) }, include: { user: true } })
      : null;

    if (!session || session.expiresAt <= new Date() || !session.user.isActive) {
      throw new AppError(401, "UNAUTHORIZED", "Please sign in.");
    }
    const { id, name, email, role } = session.user;
    res.locals.user = { id, name, email, role };
    next();
  };
}
