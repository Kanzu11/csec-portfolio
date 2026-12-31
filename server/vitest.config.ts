import { defineConfig } from "vitest/config";

// Stops Vitest from picking up the frontend's vite.config.ts one folder up.
export default defineConfig({
  test: { include: ["tests/**/*.test.ts"] },
});
