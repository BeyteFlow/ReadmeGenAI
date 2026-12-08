import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Cpu, Globe, ShieldCheck, Sparkles, Zap, Code2 } from "lucide-react";
import { navLinks } from "@/constants/navLinks";
import { OG_IMAGE } from "@/constants/seo";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Features | ReadmeGenAI" },
  description:
    "Discover ReadmeGenAI features: AI README generator powered by Gemini, GitHub Octokit integration, instant generation, and framework-aware documentation.",
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    title: "Features | ReadmeGenAI",
    description:
      "Discover ReadmeGenAI features: AI README generator powered by Gemini, GitHub Octokit integration, instant generation, and framework-aware documentation.",
    url: "/features",
    images: [OG_IMAGE],
  },
};

const features = [
  {
    icon: <Sparkles size={16} />,
    title: "Gemini intelligence",
    desc: "Leverages the latest LLM to understand not just your files, but the intent behind your code.",
  },
  {
    icon: <Globe size={16} />,
    title: "Octokit integration",
    desc: "Seamlessly pulls repository metadata, stars, and real-time structure directly from GitHub.",
  },
  {
    icon: <ShieldCheck size={16} />,
    title: "Security first",
    desc: "We never store your code. We only analyze structure and public metadata to ensure your IP stays yours.",
  },
  {
    icon: <Zap size={16} />,
    title: "Instant generation",
    desc: "Generate a complete, production-ready README in under 5 seconds — saving hours of manual writing.",
  },
  {
    icon: <Code2 size={16} />,
    title: "Framework aware",
    desc: "Automatically detects Next.js, Go, Python, and more to provide relevant setup instructions.",
  },
  {
    icon: <Cpu size={16} />,
    title: "Custom logic",
    desc: "Uses custom-tuned prompts to ensure your documentation sounds human, professional, and clear.",
  },
];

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
      name: "Features",
      item: "https://readmegen-ai.vercel.app/features",
    },
  ],
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar links={navLinks} />

      <main>
        <PageHeader
          index="02"
          label="Features"
          meta="Six reasons"
          title={
            <>
              Everything the
              <br />
              <span className="-rotate-1 inline-block border-2 border-lime bg-lime px-2 pt-[0.03em] pb-[0.05em] leading-[0.78] text-ink">
                generator
              </span>
              <br />
              does for you.
            </>
          }
          lede="Powered by AI, built for developers. Every piece below exists to get a README out of your repo and into a stranger's hands without you opening an editor."
        />

        <section className="border-b-2 border-paper/20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="flex items-center justify-between gap-4 border-b-2 border-paper/20 py-4">
              <span className="label text-paper/55">Capabilities</span>
              <span className="label text-paper/55">01 → 06</span>
            </div>

            <div className="grid grid-cols-1 border-paper/20 md:grid-cols-2 lg:grid-cols-3">
              {features.map((f, i) => (
                <article
                  key={f.title}
                  data-reveal
                  style={
                    { "--reveal-delay": `${i * 55}ms` } as React.CSSProperties
                  }
                  className="group flex flex-col gap-6 border-b-2 border-paper/20 p-6 transition-colors duration-200 hover:bg-paper hover:text-ink md:p-8 lg:border-r-2 lg:[&:nth-child(3n)]:border-r-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="label text-paper/55 group-hover:text-ink/65">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center border-2 border-paper/30 text-lime transition-colors group-hover:border-ink group-hover:text-ink">
                      {f.icon}
                    </span>
                  </div>
                  <h2 className="text-[17px] font-black uppercase leading-tight tracking-[-0.02em]">
                    {f.title}
                  </h2>
                  <p className="text-[13px] leading-relaxed text-paper/55 group-hover:text-ink/65">
                    {f.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-lime text-ink">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between md:py-14">
            <h2 className="max-w-[22ch] text-[clamp(1.8rem,4vw,3rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
              Run it on your own repo.
            </h2>
            <Link
              href="/generate"
              className="press inline-flex w-fit items-center gap-3 border-2 border-ink bg-ink px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-lime shadow-[6px_6px_0_0_var(--paper)] hover:text-paper"
            >
              Generate a README
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
