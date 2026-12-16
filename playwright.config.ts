import { defineConfig } from "@playwright/test";

const raw = process.env.PAGES_BASE_PATH ?? "/Unit-Verse";
const base = raw === "." ? "" : raw.replace(/\/$/, "");

export default defineConfig({
  testDir: "tests",
  fullyParallel: false,
  retries: 0,
  use: {
    baseURL: `http://127.0.0.1:4173${base}/`,
    viewport: { width: 1440, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
  },
  webServer: {
    command: "node scripts/serve-pages.mjs",
    url: `http://127.0.0.1:4173${base}/`,
    timeout: 15_000,
    env: { PAGES_BASE_PATH: raw },
  },
});
