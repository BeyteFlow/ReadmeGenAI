import type { Metadata } from "next";
import ExamplesClient from "./ExamplesClient";
import { OG_IMAGE } from "@/constants/seo";

export const metadata: Metadata = {
  title: { absolute: "Examples | ReadmeGenAI" },
  description:
    "See the README structure ReadmeGenAI produces for Next.js, Go, TypeScript, Rust and Python projects, shown on real repositories.",
  alternates: {
    canonical: "/examples",
  },
  openGraph: {
    title: "Examples | ReadmeGenAI",
    description:
      "See the README structure ReadmeGenAI produces for Next.js, Go, TypeScript, Rust and Python projects, shown on real repositories.",
    url: "/examples",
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
      name: "Examples",
      item: "https://readmegen-ai.vercel.app/examples",
    },
  ],
};

export default function ExamplesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ExamplesClient />
    </>
  );
}
