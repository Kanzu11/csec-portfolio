import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Plain Vite plus React. No extra plugins, so any teammate can explain the setup.
export default defineConfig({
  plugins: [react()],
});
