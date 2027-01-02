import express, { type RequestHandler } from "express";
import helmet from "helmet";
import { pino } from "pino";
import { pinoHttp } from "pino-http";
import type { PrismaClient } from "./generated/prisma/client.js";
import { checkOrigin } from "./middleware/csrf.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { requireAdmin } from "./middleware/requireAdmin.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { changePasswordRouter } from "./modules/auth/change-password.routes.js";
import { eventsRouters } from "./modules/events/events.routes.js";
import { inquiriesRouters } from "./modules/inquiries/inquiries.routes.js";
import type { Notify } from "./modules/inquiries/notify.js";
import { projectsRouters } from "./modules/projects/projects.routes.js";
import type { Upload } from "./modules/uploads/cloudinary.js";
import { uploadsRouter } from "./modules/uploads/uploads.routes.js";
import { usersRouter } from "./modules/users/users.routes.js";
import { healthRouter } from "./routes/health.js";

type AppOptions = {
  checkDb: () => Promise<unknown>;
  logLevel?: string;
  db?: PrismaClient;
  /** Admin routes are only mounted when an auth guard is supplied. */
  requireAuth?: RequestHandler;
  notify?: Notify;
  upload?: Upload;
  allowedOrigins?: string[];
  secureCookies?: boolean;
};

export function createApp(options: AppOptions) {
  const { checkDb, logLevel = "info", db, requireAuth, notify, upload } = options;
  const { allowedOrigins = [], secureCookies = true } = options;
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

  app.use(["/api/v1/auth", "/api/v1/admin"], checkOrigin(allowedOrigins));

  if (requireAuth) app.use("/api/v1/admin/uploads", requireAuth, uploadsRouter(upload));

  if (db) {
    app.use("/api/v1/auth", authRouter(db, secureCookies));
    app.use("/api/v1/auth", changePasswordRouter(db));
    if (requireAuth) app.use("/api/v1/admin/users", requireAuth, requireAdmin, usersRouter(db));

    const events = eventsRouters(db);
    app.use("/api/v1/events", events.publicRouter);
    if (requireAuth) app.use("/api/v1/admin/events", requireAuth, events.adminRouter);

    const projects = projectsRouters(db);
    app.use("/api/v1/projects", projects.publicRouter);
    if (requireAuth) app.use("/api/v1/admin/projects", requireAuth, projects.adminRouter);

    const inquiries = inquiriesRouters(db, notify);
    app.use("/api/v1/inquiries", inquiries.publicRouter);
    if (requireAuth) app.use("/api/v1/admin/inquiries", requireAuth, inquiries.adminRouter);
  }

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
