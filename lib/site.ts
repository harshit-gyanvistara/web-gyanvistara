// Canonical production origin. Override with NEXT_PUBLIC_SITE_URL for previews.
// An empty or localhost value is ignored, so a copied .env can never put localhost in the sitemap.
const env = process.env.NEXT_PUBLIC_SITE_URL;
export const SITE = (env && !/\/\/(localhost|127\.0\.0\.1)\b/.test(env) ? env : "https://www.gyanvistara.ai").replace(/\/$/, "");

// Home-page sections that get clean, hash-free URLs (see next.config.mjs rewrites).
export const SECTIONS = ["features", "workflow", "samples", "why", "faq", "join"] as const;
