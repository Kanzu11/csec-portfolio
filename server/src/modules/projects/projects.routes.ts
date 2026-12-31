import { Router } from "express";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { parse } from "../../lib/validate.js";
import { adminQuery, createSchema, importSchema, publicQuery, reorderSchema, updateSchema } from "./projects.schema.js";
import { projectsService } from "./projects.service.js";

export function projectsRouters(db: PrismaClient) {
  const projects = projectsService(db);
  const publicRouter = Router();
  const adminRouter = Router();

  publicRouter.get("/", async (req, res) => {
    res.json(await projects.listPublic(parse(publicQuery, req.query).division));
  });

  adminRouter.get("/", async (req, res) => {
    res.json(await projects.listAdmin(parse(adminQuery, req.query)));
  });
  adminRouter.post("/", async (req, res) => {
    res.status(201).json(await projects.create(parse(createSchema, req.body)));
  });
  adminRouter.post("/import", async (req, res) => {
    res.json(await projects.importMany(parse(importSchema, req.body).projects));
  });
  adminRouter.put("/reorder", async (req, res) => {
    await projects.reorder(parse(reorderSchema, req.body).orderedIds);
    res.status(204).end();
  });
  adminRouter.patch("/:id", async (req, res) => {
    res.json(await projects.update(req.params.id, parse(updateSchema, req.body)));
  });
  adminRouter.delete("/:id", async (req, res) => {
    await projects.remove(req.params.id);
    res.status(204).end();
  });
  adminRouter.post("/:id/publish", async (req, res) => {
    res.json(await projects.publish(req.params.id));
  });
  adminRouter.post("/:id/discard-draft", async (req, res) => {
    res.json(await projects.discardDraft(req.params.id));
  });

  return { publicRouter, adminRouter };
}
