import express from "express";
import helmet from "helmet";
import { pino } from "pino";
import { pinoHttp } from "pino-http";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { healthRouter } from "./routes/health.js";

type AppOptions = {
  checkDb: () => Promise<unknown>;
  logLevel?: string;
};

export function createApp({ checkDb, logLevel = "info" }: AppOptions) {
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

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
