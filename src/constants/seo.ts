export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://readmegen-ai.vercel.app";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "ReadmeGenAI - AI README Generator for GitHub Projects",
} as const;
