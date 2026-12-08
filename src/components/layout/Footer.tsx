import { Github } from "lucide-react";
import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { name: "Generate", href: "/generate" },
      { name: "Features", href: "/features" },
      { name: "Examples", href: "/examples" },
      { name: "Docs", href: "/docs" },
    ],
  },
  {
    title: "Project",
    links: [
      { name: "Repository", href: "https://github.com/BeyteFlow/ReadmeGenAI" },
      {
        name: "Issues",
        href: "https://github.com/BeyteFlow/ReadmeGenAI/issues",
      },
      {
        name: "License",
        href: "https://github.com/BeyteFlow/ReadmeGenAI/blob/main/LICENSE",
      },
      { name: "Maintainer", href: "https://naheel.me" },
    ],
  },
];

export const Footer = () => (
  <footer className="border-t-2 border-paper/20 bg-ink">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="flex flex-col gap-10 border-b-2 border-paper/20 py-10 md:flex-row md:justify-between md:py-14">
        <div className="max-w-[34ch]">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center border-2 border-paper bg-lime text-ink shadow-[3px_3px_0_0_var(--paper)]">
              <span className="font-mono text-sm font-bold leading-none">
                R
              </span>
            </span>
            <span className="font-mono text-[13px] font-bold tracking-tight">
              Readme<span className="text-accent">Gen</span>AI
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-paper/55">
            An AI README generator for GitHub. Reads the repo, writes the
            markdown, gets out of the way.
          </p>
          <a
            href="https://github.com/BeyteFlow/ReadmeGenAI"
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-6 inline-flex items-center gap-2 border-2 border-paper/35 px-3 py-2 text-paper/60 hover:border-paper hover:text-paper"
          >
            <Github size={14} />
            <span className="label">Star on GitHub</span>
          </a>
        </div>

        <div className="flex gap-12 sm:gap-20">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="label text-paper/55">{column.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-paper/60 transition-colors hover:text-lime"
                      {...(link.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="label text-paper/55">
          © 2026 ReadmeGenAI — built for people who ship
        </span>
        <span className="label text-paper/55">Next.js · Gemini · Octokit</span>
      </div>
    </div>
  </footer>
);
