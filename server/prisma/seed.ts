// Reuses the frontend's seed records, so text and IDs exist in one place only.
import { SEED_EVENTS } from "../../src/data/events.js";
import { SEED_PROJECTS } from "../../src/data/projects.js";
import { loadConfig } from "../src/config.js";
import { createDb } from "../src/lib/db.js";

const db = createDb(loadConfig().DATABASE_URL);
const publishedAt = new Date();

try {
  const events = await db.event.createMany({
    skipDuplicates: true, // never overwrite admin edits
    data: SEED_EVENTS.map(({ date, image, ...event }, sortOrder) => ({
      ...event,
      date: date ? new Date(date) : null,
      imageUrl: image,
      sortOrder,
      publishedAt,
    })),
  });

  const projects = await db.project.createMany({
    skipDuplicates: true,
    data: SEED_PROJECTS.map(({ image, ...project }, sortOrder) => ({
      ...project,
      imageUrl: image ?? null,
      sortOrder,
      publishedAt,
    })),
  });

  console.log(`Inserted ${events.count} events and ${projects.count} projects.`);
} finally {
  await db.$disconnect();
}
