import type { Metadata } from "next";
import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { ReadmeArtifact } from "@/components/sections/ReadmeArtifact";
import { Steps } from "@/components/sections/Steps";
import { Features } from "@/components/sections/Features";
import { SEOSection } from "@/components/sections/SEOSection";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/layout/Footer";
import { Code, Layout, FileText } from "lucide-react";
import { navLinks } from "@/constants/navLinks";
import { OG_IMAGE } from "@/constants/seo";

export const metadata: Metadata = {
  title: {
    absolute: "AI README Generator for GitHub Projects | ReadmeGenAI",
  },
  description:
    "Instantly create professional GitHub README files with ReadmeGenAI. Our AI README generator analyzes your repo and produces polished markdown docs in seconds.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI README Generator for GitHub Projects | ReadmeGenAI",
    description:
      "Instantly create professional GitHub README files with ReadmeGenAI. Our AI README generator analyzes your repo and produces polished markdown docs in seconds.",
    url: "/",
    images: [OG_IMAGE],
  },
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ReadmeGenAI",
  url: "https://readmegen-ai.vercel.app",
  description:
    "AI README generator for GitHub projects. Instantly create professional markdown documentation from any public repository.",
};

export default function Home() {
  const featureList = [
    {
      icon: <Code size={17} />,
      title: "Context awareness",
      desc: "Detects frameworks and dependencies automatically using advanced AST parsing.",
    },
    {
      icon: <Layout size={17} />,
      title: "Clean templates",
      desc: "Formatted markdown following GitHub best practices for maximum readability.",
    },
    {
      icon: <FileText size={17} />,
      title: "AI optimization",
      desc: "Leverages Gemini 3 Flash to ensure project clarity and SEO-friendly documentation.",
    },
  ];

  return (
    <div className="min-h-screen bg-ink text-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <Navbar links={navLinks} />

      <main>
        <Hero />
        <Marquee />
        <ReadmeArtifact />
        <Steps />
        <Features items={featureList} />
        <SEOSection />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
