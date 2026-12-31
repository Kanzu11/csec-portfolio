import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { createDb } from "./lib/db.js";

const config = loadConfig();
const db = createDb(config.DATABASE_URL);
const app = createApp({
  checkDb: () => db.$queryRaw`SELECT 1`,
  db,
  logLevel: config.LOG_LEVEL,
});

const server = app.listen(config.PORT, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${config.PORT}/api/v1`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close(async () => {
      await db.$disconnect();
      process.exit(0);
    });
  });
}
