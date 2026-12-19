// Canonical production origin. Override with NEXT_PUBLIC_SITE_URL for previews.
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gyanvistara.ai").replace(/\/$/, "");

// Home-page sections that get clean, hash-free URLs (see next.config.mjs rewrites).
export const SECTIONS = ["features", "workflow", "samples", "why", "faq", "join"] as const;
