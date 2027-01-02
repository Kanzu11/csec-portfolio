import { defineConfig } from "vitest/config";

// Stops Vitest from picking up the frontend's vite.config.ts one folder up.
export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // The files share one test database, so they must run one at a time.
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
});
