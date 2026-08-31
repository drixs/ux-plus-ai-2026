// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static site (default output). Vercel auto-detects Astro — no adapter needed.
export default defineConfig({
  site: "https://ux-plus-ai-2026.vercel.app",
  vite: {
    plugins: [tailwindcss()],
  },
});
