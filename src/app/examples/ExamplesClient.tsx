"use client";
import React, { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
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
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar links={navLinks} />

      <main className="pt-32 pb-20 px-4">
        {/* Header */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">
            See the README structure <br />
            <span className="bg-clip-text text-transparent bg-linear-to-b from-white to-white/40">
              ReadmeGenAI produces.
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            ReadmeGenAI detects a repository&apos;s language, framework and
            dependencies, then writes sections that match that stack &mdash; a
            Go service gets build and test commands, a component library gets
            usage examples and a theming note, a Python API gets endpoint
            tables. The samples below show the structure for six common project
            types.
          </p>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto mt-6">
            Sample output, shown to illustrate format. Repository names, star
            counts and links are real; the markdown is an example of the section
            layout, not a generation from that repository.
          </p>
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {examples.map((example) => (
            <div
              key={example.repo}
              className="group relative p-8 rounded-3xl bg-zinc-950 border border-white/5 hover:border-white/20 transition-all flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="p-2.5 rounded-xl bg-white/5 text-[10px] font-semibold tracking-wider uppercase text-gray-300">
                  {example.language}
                </span>
                <button
                  onClick={() =>
                    setPreview({
                      markdown: example.markdown,
                      repo: example.repo,
                    })
                  }
                  className="flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  aria-label={`Preview sample README for ${example.repo}`}
                >
                  <Eye size={14} /> Sample output
                </button>
              </div>

              <h2 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                {example.title}
              </h2>

              <a
                href={`https://github.com/${example.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gray-500 font-mono mb-4 hover:text-gray-300 transition-colors w-fit"
              >
                <Github size={13} className="shrink-0" />
                {example.repo}
                <span className="text-gray-600">
                  &middot; {formatStars(example.stars)} stars
                </span>
              </a>

              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {example.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                {example.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 rounded-md bg-white/5 text-[10px] font-semibold tracking-wider uppercase text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Button variant="outline" className="w-full text-sm py-2" asChild>
                <Link href="/generate">
                  Generate for your repo
                  <ExternalLink size={14} />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* How it adapts */}
        <section className="max-w-4xl mx-auto mt-24">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tighter mb-8 text-center">
            What changes between project types
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-base font-bold mb-2 text-white">
                Install and run commands
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                ReadmeGenAI reads package manifests to pick the right commands
                &mdash; <code className="text-gray-300">npm</code> for a Node
                project, <code className="text-gray-300">go install</code> for
                Go, <code className="text-gray-300">cargo add</code> for Rust,
                <code className="text-gray-300"> pip</code> for Python.
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold mb-2 text-white">
                Dependency-aware feature lists
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Detected frameworks shape the feature section, so a Next.js repo
                describes routing and rendering while a Flask app describes
                routes and templates.
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold mb-2 text-white">
                Language detection
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Output language is selectable across 13 options, so the README
                can ship in English, Danish, Spanish, French, German, Chinese,
                Japanese, Korean, Portuguese, Russian, Arabic or Turkish.
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold mb-2 text-white">
                Standard Markdown only
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Output is plain CommonMark with GitHub-flavoured tables and code
                fences &mdash; no badges to maintain, no HTML, nothing that
                breaks when rendered on a different host.
              </p>
            </div>
          </div>
        </section>

        {/* Modal */}
        {preview && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setPreview(null)}
          >
            <div
              className="bg-zinc-900 border border-white/10 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`Sample README for ${preview.repo}`}
            >
              <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/5">
                <span className="text-xs font-mono text-gray-400">
                  SAMPLE_README.md
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(preview.markdown)}
                    title="Copy to clipboard"
                    aria-label="Copy sample README"
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                  >
                    {copied ? (
                      <Check size={16} className="text-emerald-400" />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                  <button
                    ref={closeButtonRef}
                    aria-label="Close preview"
                    onClick={() => {
                      setPreview(null);
                      setCopied(false);
                    }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
              <div className="p-8 max-h-[60vh] overflow-y-auto">
                <pre className="text-sm text-zinc-300 font-mono whitespace-pre-wrap leading-relaxed">
                  {preview.markdown}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-24 max-w-4xl mx-auto p-12 rounded-[3rem] bg-linear-to-b from-zinc-900 to-black border border-white/5 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to document your project?
          </h2>
          <Button className="px-12 py-6 text-lg" asChild>
            <Link href="/generate">Start Generating for Free</Link>
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
