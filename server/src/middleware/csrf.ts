import type { RequestHandler } from "express";
import { AppError } from "../lib/errors.js";

/**
 * Browsers attach an Origin header to cross-site writes, so any unknown origin is refused.
 * Tools such as PowerShell send none, and they cannot borrow a visitor's cookie.
 */
export function checkOrigin(allowed: string[]): RequestHandler {
  return (req, res, next) => {
    res.set("Cache-Control", "no-store");
    const origin = req.get("origin");
    const safe = ["GET", "HEAD", "OPTIONS"].includes(req.method);
    if (!safe && origin && !allowed.includes(origin)) {
      throw new AppError(403, "FORBIDDEN", "Request origin is not allowed.");
    }
    next();
  };
}
