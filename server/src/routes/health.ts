import { Router } from "express";

export function healthRouter(checkDb: () => Promise<unknown>) {
  const router = Router();

  router.get("/health", async (req, res) => {
    try {
      await checkDb();
      res.json({ status: "ok", db: "connected" });
    } catch (err) {
      req.log.warn({ err }, "Database health check failed");
      res.status(503).json({ status: "degraded", db: "disconnected" });
    }
  });

  return router;
}
