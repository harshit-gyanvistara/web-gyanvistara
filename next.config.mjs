const sections = ["features", "workflow", "samples", "why", "faq", "join"];

/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  // Clean section URLs (/features, /faq, …) serve the home page; <SectionScroll /> scrolls to the section.
  // Each carries a canonical pointing at "/", so search engines treat them as one page.
  async rewrites() {
    return sections.map((s) => ({ source: `/${s}`, destination: "/" }));
  },
};
