import type { RequestHandler } from "express";
import { AppError } from "../lib/errors.js";

/** Must run after requireAuth. */
export const requireAdmin: RequestHandler = (_req, res, next) => {
  if (res.locals.user?.role !== "admin") {
    throw new AppError(403, "FORBIDDEN", "Admin access is required.");
  }
  next();
};
