import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Security headers. HSTS is already set by Vercel.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Static assets in /public are not content-hashed, so they cannot be
        // served immutable. A long max-age with SWR keeps them cacheable while
        // still picking up an overwrite within a day.
        source:
          "/:file(favicon\\.ico|og-image\\.png|icon-192\\.png|apple-icon\\.png|ReadmeGenAI\\.png)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
