import express, { type RequestHandler } from "express";
import helmet from "helmet";
import { pino } from "pino";
import { pinoHttp } from "pino-http";
import type { PrismaClient } from "./generated/prisma/client.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { eventsRouters } from "./modules/events/events.routes.js";
import { projectsRouters } from "./modules/projects/projects.routes.js";
import { healthRouter } from "./routes/health.js";

type AppOptions = {
  checkDb: () => Promise<unknown>;
  logLevel?: string;
  db?: PrismaClient;
  /** Admin routes are only mounted when an auth guard is supplied (Phase 5). */
  requireAuth?: RequestHandler;
};

export function createApp({ checkDb, logLevel = "info", db, requireAuth }: AppOptions) {
  const app = express();
  const logger = pino({
    level: logLevel,
    redact: ["req.headers.cookie", "req.headers.authorization", 'res.headers["set-cookie"]'],
  });

  app.disable("x-powered-by");
  app.use(pinoHttp({ logger }));
  app.use(helmet());
  app.use(express.json({ limit: "100kb" }));

  app.use("/api/v1", healthRouter(checkDb));

  if (db) {
    const events = eventsRouters(db);
    app.use("/api/v1/events", events.publicRouter);
    if (requireAuth) app.use("/api/v1/admin/events", requireAuth, events.adminRouter);

    const projects = projectsRouters(db);
    app.use("/api/v1/projects", projects.publicRouter);
    if (requireAuth) app.use("/api/v1/admin/projects", requireAuth, projects.adminRouter);
  }

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
