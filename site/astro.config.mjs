import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

/**
 * Canonical origin. On Vercel this resolves automatically to the production
 * domain; set SITE_URL to override (custom domain, preview builds, local).
 */
const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const site =
  process.env.SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:4321");

export default defineConfig({
  site,
  output: "static",
  integrations: [sitemap()],
  build: {
    inlineStylesheets: "always",
  },
  devToolbar: { enabled: false },
});
