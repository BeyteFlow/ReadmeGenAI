"use client";
import React, { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { ExternalLink, Eye, X, Copy, Check, Github } from "lucide-react";
import Link from "next/link";
import { navLinks } from "@/constants/navLinks";

/**
 * Every repository below is real and public, and every star count was read from
 * the GitHub API on 2026-12-07. Links go to the actual repos.
 *
 * The `markdown` field is NOT output generated from these repositories. It is a
 * hand-written illustration of the section structure ReadmeGenAI produces for
 * that kind of project. The UI labels it "Sample output" for that reason —
 * do not present these as real generations without actually running the tool.
 */
const examples = [
  {
    title: "Next.js Application",
    repo: "vercel/next.js",
    stars: 144020,
    language: "JavaScript",
    tags: ["JavaScript", "React", "SSR"],
    description:
      "Full-stack framework docs: quick start, routing, rendering modes and deployment configuration.",
    markdown: `# Next.js

The React Framework for building full-stack web applications.

## Quick Start

\`\`\`bash
npx create-next-app@latest
cd my-app
npm run dev
\`\`\`

## Features

- **App Router** — file-system based routing with nested layouts
- **Server Components** — render on the server by default
- **Built-in optimizations** — images, fonts and scripts

## Project Structure

| Path | Purpose |
|------|---------|
| \`app/\` | Routes, layouts and pages |
| \`public/\` | Static assets |
| \`next.config.js\` | Build configuration |

## Deployment

Deploy to Vercel, or run \`next build && next start\` anywhere Node runs.

## License

MIT`,
  },
  {
    title: "Go Backend",
    repo: "golang/go",
    stars: 139536,
    language: "Go",
    tags: ["Go", "CLI", "Tooling"],
    description:
      "Systems project docs: install paths, build commands, testing workflow and contribution notes.",
    markdown: `# Project Name

A high-throughput service written in Go.

## Installation

\`\`\`bash
go install ./cmd/server
\`\`\`

## Usage

\`\`\`bash
server --port 8080 --config ./config.yaml
\`\`\`

## Configuration

| Flag | Default | Description |
|------|---------|-------------|
| \`--port\` | \`8080\` | Listen port |
| \`--config\` | \`config.yaml\` | Config file path |

## Testing

\`\`\`bash
go test ./... -race -cover
\`\`\`

## License

Apache-2.0`,
  },
  {
    title: "TypeScript Component Library",
    repo: "shadcn-ui/ui",
    stars: 130160,
    language: "TypeScript",
    tags: ["TypeScript", "React", "UI"],
    description:
      "Library docs: install command, component usage examples, theming and accessibility notes.",
    markdown: `# Component Library

Accessible, composable UI components you own and can edit.

## Installation

\`\`\`bash
npm install
\`\`\`

## Usage

\`\`\`tsx
import { Button } from "@/components/ui/button"

export function Demo() {
  return <Button variant="outline">Click me</Button>
}
\`\`\`

## Available Components

- Button, Input, Select
- Dialog, Sheet, Popover
- Table, Tabs, Accordion

## Theming

Components read CSS custom properties, so a single theme file restyles the set.

## License

MIT`,
  },
  {
    title: "Rust Systems Project",
    repo: "rust-lang/rust",
    stars: 122519,
    language: "Rust",
    tags: ["Rust", "Systems", "Performance"],
    description:
      "Performance-oriented docs: cargo install, feature flags, benchmarks and MSRV policy.",
    markdown: `# Project Name

A memory-safe systems component written in Rust.

## Installation

\`\`\`bash
cargo add my-crate
\`\`\`

## Usage

\`\`\`rust
use my_crate::Config;

fn main() {
    let cfg = Config::default();
    println!("{cfg:?}");
}
\`\`\`

## Feature Flags

| Feature | Default | Description |
|---------|---------|-------------|
| \`std\` | yes | Standard library support |
| \`serde\` | no | Serialization support |

## Benchmarks

\`\`\`bash
cargo bench
\`\`\`

## MSRV

Rust 1.70 or newer.

## License

MIT OR Apache-2.0`,
  },
  {
    title: "Python API",
    repo: "fastapi/fastapi",
    stars: 105328,
    language: "Python",
    tags: ["Python", "API", "Async"],
    description:
      "Service docs: dependency install, run command, endpoint reference and OpenAPI notes.",
    markdown: `# API Service

A typed, async HTTP API.

## Installation

\`\`\`bash
pip install -e .
\`\`\`

## Run

\`\`\`bash
uvicorn app.main:app --reload
\`\`\`

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | \`/items\` | List items |
| POST | \`/items\` | Create an item |
| GET | \`/items/{id}\` | Fetch one item |

## Interactive Docs

Open \`/docs\` for the generated OpenAPI interface.

## Testing

\`\`\`bash
pytest -q
\`\`\`

## License

MIT`,
  },
  {
    title: "Python Web App",
    repo: "pallets/flask",
    stars: 74773,
    language: "Python",
    tags: ["Python", "Web", "Templates"],
    description:
      "Web application docs: virtualenv setup, run instructions, routes and template layout.",
    markdown: `# Web Application

A small server-rendered web app.

## Setup

\`\`\`bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
\`\`\`

## Run

\`\`\`bash
flask --app app run --debug
\`\`\`

## Routes

| Route | Method | View |
|-------|--------|------|
| \`/\` | GET | Home |
| \`/login\` | GET, POST | Sign in |
| \`/dashboard\` | GET | Requires session |

## Project Layout

\`\`\`
app/
├── templates/
├── static/
└── __init__.py
\`\`\`

## License

BSD-3-Clause`,
  },
];

function formatStars(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(0)}k` : String(n);
}

export default function ExamplesClient() {
  const [preview, setPreview] = useState<{
    markdown: string;
    repo: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (preview) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setPreview(null);
      };
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [preview]);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setCopied(true);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="min-h-screen bg-ink text-paper">
      <Navbar links={navLinks} />

      <main>
        <PageHeader
          index="03"
          label="Examples"
          meta="Sample output, real repos"
          title={
            <>
              See the README
              <br />
              <span className="text-paper/35">structure</span>
              <br />
              it produces.
            </>
          }
          lede="ReadmeGenAI detects a repository's language, framework and dependencies, then writes sections that match that stack — a Go service gets build and test commands, a component library gets usage examples and a theming note."
        />

        <section className="border-b-2 border-paper/20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-paper/20 py-4">
              <span className="label text-paper/45">Six project types</span>
              <span className="label max-w-[46ch] text-paper/25">
                Sample output shown to illustrate format. Repo names and stars
                are real; the markdown is a section layout, not a generation.
              </span>
            </div>

            <div className="grid grid-cols-1 border-paper/20 md:grid-cols-2 lg:grid-cols-3">
              {examples.map((example, index) => (
                <article
                  key={example.repo}
                  data-reveal
                  style={
                    {
                      "--reveal-delay": `${index * 55}ms`,
                    } as React.CSSProperties
                  }
                  className="group flex flex-col border-b-2 border-paper/20 p-6 transition-colors duration-200 hover:bg-paper hover:text-ink md:p-8 lg:border-r-2 lg:[&:nth-child(3n)]:border-r-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="label border-2 border-paper/25 px-2 py-1.5 text-paper/60 group-hover:border-ink/30 group-hover:text-ink/60">
                      {example.language}
                    </span>
                    <button
                      onClick={() =>
                        setPreview({
                          markdown: example.markdown,
                          repo: example.repo,
                        })
                      }
                      className="label flex items-center gap-1.5 text-lime underline decoration-2 underline-offset-4 hover:text-accent group-hover:text-accent"
                      aria-label={`Preview sample README for ${example.repo}`}
                    >
                      <Eye size={12} /> Sample output
                    </button>
                  </div>

                  <h2 className="mt-8 text-[17px] font-black uppercase leading-tight tracking-[-0.02em]">
                    {example.title}
                  </h2>

                  <a
                    href={`https://github.com/${example.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex w-fit items-center gap-2 font-mono text-[11px] text-paper/45 transition-colors hover:text-paper group-hover:text-ink/60 group-hover:hover:text-ink"
                  >
                    <Github size={12} className="shrink-0" />
                    {example.repo}
                    <span className="text-paper/30 group-hover:text-ink/40">
                      · {formatStars(example.stars)} stars
                    </span>
                  </a>

                  <p className="mt-4 text-[13px] leading-relaxed text-paper/55 group-hover:text-ink/65">
                    {example.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-8">
                    {example.tags.map((tag) => (
                      <span
                        key={tag}
                        className="label border border-paper/20 px-2 py-1 text-paper/45 group-hover:border-ink/20 group-hover:text-ink/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/generate"
                    className="press mt-6 inline-flex items-center justify-between gap-2 border-2 border-paper/35 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-paper/80 hover:border-ink hover:bg-ink hover:text-lime group-hover:border-ink group-hover:text-ink group-hover:hover:bg-ink group-hover:hover:text-lime"
                  >
                    Generate for your repo
                    <ExternalLink size={13} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it adapts */}
        <section className="border-b-2 border-paper/20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="flex items-center justify-between gap-4 border-b-2 border-paper/20 py-4">
              <span className="label text-paper/45">
                What changes between project types
              </span>
              <span className="label text-paper/25">04 notes</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {[
                {
                  title: "Install and run commands",
                  body: (
                    <>
                      ReadmeGenAI reads package manifests to pick the right
                      commands — <code>npm</code> for a Node project,{" "}
                      <code>go install</code> for Go, <code>cargo add</code> for
                      Rust, <code>pip</code> for Python.
                    </>
                  ),
                },
                {
                  title: "Dependency-aware feature lists",
                  body: "Detected frameworks shape the feature section, so a Next.js repo describes routing and rendering while a Flask app describes routes and templates.",
                },
                {
                  title: "Language detection",
                  body: "Output language is selectable across 13 options, so the README can ship in English, Danish, Spanish, French, German, Chinese, Japanese, Korean, Portuguese, Russian, Arabic or Turkish.",
                },
                {
                  title: "Standard Markdown only",
                  body: "Output is plain CommonMark with GitHub-flavoured tables and code fences — no badges to maintain, no HTML, nothing that breaks when rendered on a different host.",
                },
              ].map((note, i) => (
                <article
                  key={note.title}
                  data-reveal
                  style={
                    { "--reveal-delay": `${i * 55}ms` } as React.CSSProperties
                  }
                  className="border-b-2 border-paper/20 p-6 md:p-8 md:even:border-l-2 md:even:border-paper/20 md:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="label border-2 border-paper/25 px-2 py-1.5 text-lime">
                      0{i + 1}
                    </span>
                    <h3 className="text-[13px] font-black uppercase tracking-[0.02em]">
                      {note.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-[13px] leading-relaxed text-paper/55 [&_code]:font-mono [&_code]:text-paper/80">
                    {note.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Modal */}
        {preview && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm motion-safe:animate-in motion-safe:fade-in duration-200"
            onClick={() => setPreview(null)}
          >
            <div
              className="w-full max-w-2xl border-2 border-paper bg-ink shadow-[10px_10px_0_0_var(--lime)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`Sample README for ${preview.repo}`}
            >
              <div className="flex items-center justify-between gap-4 border-b-2 border-paper/20 px-4 py-3">
                <span className="label text-paper/50">
                  sample_readme.md · {preview.repo}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleCopy(preview.markdown)}
                    title="Copy to clipboard"
                    aria-label="Copy sample README"
                    className="press flex h-9 w-9 items-center justify-center border-2 border-paper/25 text-paper/60 hover:border-lime hover:text-lime"
                  >
                    {copied ? (
                      <Check size={14} className="text-lime" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                  <button
                    ref={closeButtonRef}
                    aria-label="Close preview"
                    onClick={() => {
                      setPreview(null);
                      setCopied(false);
                    }}
                    className="press flex h-9 w-9 items-center justify-center border-2 border-paper/25 text-paper/60 hover:border-accent hover:text-accent"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-5 md:p-7">
                <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-paper/70">
                  {preview.markdown}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <section className="bg-lime text-ink">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between md:py-14">
            <h2 className="max-w-[20ch] text-[clamp(1.8rem,4vw,3rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
              Ready to document your project?
            </h2>
            <Link
              href="/generate"
              className="press inline-flex w-fit items-center gap-3 border-2 border-ink bg-ink px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-lime shadow-[6px_6px_0_0_var(--paper)] hover:text-paper"
            >
              Start generating — free
              <ExternalLink size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
