import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { createDb } from "./lib/db.js";
import { createRequireAuth } from "./modules/auth/session.js";
import { cloudinaryUploader } from "./modules/uploads/cloudinary.js";
import { brevoNotifier } from "./modules/inquiries/notify.js";

const config = loadConfig();
const db = createDb(config.DATABASE_URL);

const { BREVO_API_KEY: apiKey, NOTIFY_FROM: from, NOTIFY_TO: to } = config;
const notify = apiKey && from && to ? brevoNotifier({ apiKey, from, to }) : undefined;
if (!notify) console.warn("Inquiry emails are off: Brevo settings are not complete.");

const { CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: cloudKey, CLOUDINARY_API_SECRET: apiSecret } = config;
const upload =
  cloudName && cloudKey && apiSecret ? cloudinaryUploader({ cloudName, apiKey: cloudKey, apiSecret }) : undefined;
if (!upload) console.warn("Image uploads are off: Cloudinary settings are not complete.");

const app = createApp({
  checkDb: () => db.$queryRaw`SELECT 1`,
  db,
  notify,
  upload,
  requireAuth: createRequireAuth(db),
  allowedOrigins: config.APP_ORIGINS,
  secureCookies: config.NODE_ENV === "production",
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
