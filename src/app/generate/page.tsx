import type { Metadata } from "next";
import GeneratePageClient from "./GeneratePageClient";
import { OG_IMAGE } from "@/constants/seo";

export const metadata: Metadata = {
  title: { absolute: "Generate README | ReadmeGenAI" },
  description:
    "Paste any GitHub repository URL and instantly generate a polished, professional README with ReadmeGenAI — the free AI README generator for developers.",
  alternates: {
    canonical: "/generate",
  },
  openGraph: {
    title: "Generate README | ReadmeGenAI",
    description:
      "Paste any GitHub repository URL and instantly generate a polished, professional README with ReadmeGenAI — the free AI README generator for developers.",
    url: "/generate",
    images: [OG_IMAGE],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://readmegen-ai.vercel.app/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Generate README",
      item: "https://readmegen-ai.vercel.app/generate",
    },
  ],
};

export default function GeneratePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <GeneratePageClient />
    </>
  );
}
