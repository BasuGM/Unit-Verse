import type { NextConfig } from "next";

/**
 * GitHub Pages base path. Unset or empty for local dev and for a site served
 * from the domain root. Project sites set PAGES_BASE_PATH=/Unit-Verse
 * (see .github/workflows/pages.yml).
 */
const rawBasePath = (process.env.PAGES_BASE_PATH ?? "").replace(/\/$/, "");
const basePath = rawBasePath === "." ? "" : rawBasePath;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
