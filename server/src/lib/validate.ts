import type { z } from "zod";
import { AppError } from "./errors.js";

export function parse<T extends z.ZodType>(schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const details = result.error.issues.map((i) => ({ field: i.path.join("."), issue: i.message }));
  throw new AppError(400, "VALIDATION_ERROR", "Invalid request.", details);
}
