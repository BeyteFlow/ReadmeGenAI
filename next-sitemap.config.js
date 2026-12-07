// next-sitemap.config.js

/**
 * Date each route's content last meaningfully changed.
 *
 * Do not stamp `new Date()` here. A lastmod that moves on every deployment is
 * noise, and Google discounts lastmod across the whole sitemap once it proves
 * unreliable — which costs recrawl priority on the one signal we control.
 *
 * Bump a date only when the page's visible content actually changes.
 */
const CONTENT_UPDATED = {
  "/": "2026-12-07",
  "/features": "2026-11-20",
  "/examples": "2026-12-07",
  "/docs": "2026-11-20",
  "/generate": "2026-12-07",
};

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://readmegen-ai.vercel.app",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  additionalPaths: async () => [
    {
      loc: "/",
      changefreq: "weekly",
      priority: 1.0,
      lastmod: CONTENT_UPDATED["/"],
    },
    {
      loc: "/features",
      changefreq: "monthly",
      priority: 0.8,
      lastmod: CONTENT_UPDATED["/features"],
    },
    {
      loc: "/examples",
      changefreq: "monthly",
      priority: 0.8,
      lastmod: CONTENT_UPDATED["/examples"],
    },
    {
      loc: "/docs",
      changefreq: "monthly",
      priority: 0.8,
      lastmod: CONTENT_UPDATED["/docs"],
    },
    {
      loc: "/generate",
      changefreq: "weekly",
      priority: 0.9,
      lastmod: CONTENT_UPDATED["/generate"],
    },
  ],
};
