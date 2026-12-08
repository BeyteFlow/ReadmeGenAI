import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { QuickStart } from "@/components/docs/QuickStart";
import { DocSections } from "@/components/docs/DocSections";
import { FAQ } from "@/components/docs/FAQ";
import { navLinks } from "@/constants/navLinks";
import { OG_IMAGE } from "@/constants/seo";

export const metadata: Metadata = {
  title: { absolute: "Documentation | ReadmeGenAI" },
  description:
    "Learn how to use ReadmeGenAI, the AI README generator for GitHub. Quick-start guides, API docs, FAQs, and tips for perfect GitHub README files.",
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "Documentation | ReadmeGenAI",
    description:
      "Learn how to use ReadmeGenAI, the AI README generator for GitHub. Quick-start guides, API docs, FAQs, and tips for perfect GitHub README files.",
    url: "/docs",
    images: [OG_IMAGE],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does the AI analyze my code?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We use AST parsing and heuristic analysis to identify entry points and dependencies without storing your actual source code.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use this for private repos?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, by connecting your GitHub account, we can securely analyze private repositories with your permission.",
      },
    },
  ],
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
      name: "Documentation",
      item: "https://readmegen-ai.vercel.app/docs",
    },
  ],
};

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar links={navLinks} />

      <main>
        <PageHeader
          index="04"
          label="Docs"
          meta="Read this first"
          title={
            <>
              Documentation,
              <br />
              <span className="text-paper/35">at your</span>
              <br />
              fingertips.
            </>
          }
          lede="Everything you need to know about ReadmeGenAI — from the two-minute quick start to configuration, troubleshooting and the questions people ask before signing in."
        />

        <QuickStart />
        <DocSections />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
