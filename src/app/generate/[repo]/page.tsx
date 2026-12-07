import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GeneratePageClient from "@/app/generate/GeneratePageClient";
import { OG_IMAGE } from "@/constants/seo";

interface PageProps {
  params: Promise<{
    repo: string;
  }>;
}

// A valid repo slug is exactly "owner/repo", arriving as one encoded segment
// (e.g. /generate/facebook%2Freact). A bare word is not a repository.
const REPO_PATTERN = /^[\w.-]+\/[\w.-]+$/;

function parseRepo(slug: string): string | null {
  if (!slug || slug.length > 140) return null;
  if (!REPO_PATTERN.test(slug)) return null;
  return slug;
}

// Dynamic Metadata for SEO and social sharing
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { repo } = await params;

  // Resolve the 404 here, before the response streams, so the status code is
  // correct. Throwing inside the page component flushes 200 first.
  if (!parseRepo(repo)) {
    notFound();
  }

  const repoDisplayName = repo.split("/").slice(-1)[0] ?? repo;

  // `repo` is one decoded path segment, so "facebook/react" must be re-encoded
  // back to "facebook%2Freact". Without this the canonical and og:url point at
  // /generate/facebook/react, which is a two-segment path that 404s.
  const encodedRepo = encodeURIComponent(repo);
  const pagePath = `/generate/${encodedRepo}`;

  return {
    // The root layout template appends "| ReadmeGenAI" — do not repeat it here.
    title: `AI-Generated README for ${repoDisplayName}`,
    description: `Use ReadmeGenAI to automatically generate a professional README.md for the ${repo} repository. Paste your repo URL and get documentation instantly.`,
    alternates: {
      canonical: pagePath,
    },
    // These pages carry no unique crawlable content — they only pre-fill a form.
    // noindex keeps the URL space from becoming an index-bloat liability.
    robots: {
      index: false,
      follow: true,
    },
    openGraph: {
      title: `README for ${repoDisplayName} | ReadmeGenAI`,
      description: `Generate a polished README.md for ${repo} using ReadmeGenAI.`,
      url: pagePath,
      siteName: "ReadmeGenAI",
      images: [
        {
          ...OG_IMAGE,
          alt: `ReadmeGenAI - AI README Generator for ${repoDisplayName}`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `AI-Generated README for ${repoDisplayName}`,
      description: `Generate a professional README for ${repo} using ReadmeGenAI in seconds.`,
      images: [
        {
          ...OG_IMAGE,
          alt: `ReadmeGenAI - AI README Generator for ${repoDisplayName}`,
        },
      ],
    },
  };
}

// Server-side wrapper for the client component
export default async function GeneratePageServer({ params }: PageProps) {
  const { repo } = await params;

  if (!parseRepo(repo)) {
    notFound();
  }

  // Pass the repoSlug to the client component so it can pre-fill input
  return <GeneratePageClient repoSlug={repo} />;
}
