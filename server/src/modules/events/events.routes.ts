import { Router } from "express";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { parse } from "../../lib/validate.js";
import { adminQuery, createSchema, importSchema, publicQuery, reorderSchema, updateSchema } from "./events.schema.js";
import { eventsService } from "./events.service.js";

export function eventsRouters(db: PrismaClient) {
  const events = eventsService(db);
  const publicRouter = Router();
  const adminRouter = Router();

  publicRouter.get("/", async (req, res) => {
    res.json(await events.listPublic(parse(publicQuery, req.query).kind));
  });

  adminRouter.get("/", async (req, res) => {
    res.json(await events.listAdmin(parse(adminQuery, req.query)));
  });
  adminRouter.post("/", async (req, res) => {
    res.status(201).json(await events.create(parse(createSchema, req.body)));
  });
  adminRouter.post("/import", async (req, res) => {
    res.json(await events.importMany(parse(importSchema, req.body).events));
  });
  adminRouter.put("/reorder", async (req, res) => {
    await events.reorder(parse(reorderSchema, req.body).orderedIds);
    res.status(204).end();
  });
  adminRouter.patch("/:id", async (req, res) => {
    res.json(await events.update(req.params.id, parse(updateSchema, req.body)));
  });
  adminRouter.delete("/:id", async (req, res) => {
    await events.remove(req.params.id);
    res.status(204).end();
  });
  adminRouter.post("/:id/publish", async (req, res) => {
    res.json(await events.publish(req.params.id));
  });
  adminRouter.post("/:id/discard-draft", async (req, res) => {
    res.json(await events.discardDraft(req.params.id));
  });

  return { publicRouter, adminRouter };
}
