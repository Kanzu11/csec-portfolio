import { Router } from "express";
import { z } from "zod";
import { Prisma, type PrismaClient } from "../../generated/prisma/client.js";
import { AppError } from "../../lib/errors.js";
import { parse } from "../../lib/validate.js";
import { hashPassword } from "../auth/password.js";

const name = z.string().trim().min(2).max(100);
const role = z.enum(["admin", "officer"]);
const password = z.string().min(12).max(200);

const createSchema = z.object({
  name,
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password,
  role: role.default("officer"),
});
const updateSchema = z
  .object({ name, role, password, isActive: z.boolean() })
  .partial()
  .refine((v) => Object.keys(v).length > 0, "send at least one field");

// Never select passwordHash into a response.
const select = { id: true, name: true, email: true, role: true, isActive: true, createdAt: true };

export function usersRouter(db: PrismaClient) {
  const router = Router();

  router.get("/", async (_req, res) => {
    res.json(await db.user.findMany({ select, orderBy: { createdAt: "asc" } }));
  });

  router.post("/", async (req, res) => {
    const { password: plain, ...data } = parse(createSchema, req.body);
    try {
      const user = await db.user.create({ data: { ...data, passwordHash: await hashPassword(plain) }, select });
      res.status(201).json(user);
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
        throw new AppError(409, "CONFLICT", "A user with that email already exists.");
      }
      throw err;
    }
  });

  router.patch("/:id", async (req, res) => {
    const { id } = req.params;
    const { password: plain, ...changes } = parse(updateSchema, req.body);
    const passwordHash = plain ? await hashPassword(plain) : undefined;

    const user = await db.$transaction(async (tx) => {
      // Lock the active admins so two requests cannot remove each other at once.
      const admins = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM users WHERE role = 'admin' AND is_active FOR UPDATE`;

      if (!(await tx.user.findUnique({ where: { id }, select }))) {
        throw new AppError(404, "NOT_FOUND", "User not found.");
      }
      const losesAdmin = changes.isActive === false || changes.role === "officer";
      if (losesAdmin && admins.length === 1 && admins[0]?.id === id) {
        throw new AppError(409, "CONFLICT", "The last active admin cannot be disabled or demoted.");
      }

      if (passwordHash || changes.isActive === false) {
        await tx.session.deleteMany({ where: { userId: id } });
      }
      return tx.user.update({ where: { id }, data: { ...changes, passwordHash }, select });
    }, { maxWait: 10_000, timeout: 20_000 });

    res.json(user);
  });

  return router;
}
