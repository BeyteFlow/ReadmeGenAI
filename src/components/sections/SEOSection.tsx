import React from "react";
import { ArrowUpRight } from "lucide-react";

const benefits = [
  {
    text: "Save hours of manual writing — generate a complete, production-ready GitHub README in under 5 seconds.",
  },
  {
    text: "AI README output adapts to your stack — whether it's Next.js, Go, Python, or any other framework.",
  },
  {
    text: "Your code stays private — ReadmeGenAI only reads public repository metadata, never stores your source.",
  },
];

const notes = [
  {
    title: "Instant GitHub README generation",
    body: "Paste any public GitHub repository URL and receive a fully structured README in seconds. No templates to fill in, no markdown to learn — just a professional AI README, ready to ship.",
  },
  {
    title: "Smart codebase & framework detection",
    body: "Our GitHub README generator automatically identifies your dependencies, frameworks, and project structure to produce accurate, context-aware documentation every time.",
  },
  {
    title: "GitHub best practices, built in",
    body: "Every AI README follows GitHub's formatting standards — badges, installation instructions, usage examples, and contribution guidelines are included automatically.",
  },
  {
    title: "Free AI README generator for every developer",
    body: "ReadmeGenAI is free to use for all public repositories. Whether you're a solo developer or an open-source maintainer, quality documentation is now just one click away.",
  },
];

export const SEOSection = () => (
  <section className="relative overflow-hidden bg-paper text-ink">
    <div
      aria-hidden
      className="grid-bg-ink pointer-events-none absolute inset-0"
    />

    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-b-2 border-ink/20 py-10 md:grid-cols-12 md:py-14">
        <div className="md:col-span-4">
          <span className="label inline-block border-2 border-ink px-2 py-1.5">
            [05]
          </span>
          <h2 className="mt-5 max-w-[18ch] text-3xl font-black uppercase leading-[0.94] tracking-[-0.03em] sm:text-4xl">
            Why use an AI README generator?
          </h2>
          <p className="label mt-5 text-ink/45">Field notes for maintainers</p>

          <ul className="mt-8 hidden max-w-[24ch] border-2 border-ink/20 p-4 md:block">
            {[
              "Stack badges",
              "Install & usage",
              "API reference",
              "License",
              "Contributing",
            ].map((item) => (
              <li
                key={item}
                className="label flex items-center justify-between gap-3 border-b border-ink/15 py-2 text-ink/60 last:border-b-0"
              >
                {item}
                <span className="text-accent">✕</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-8">
          <p className="max-w-[56ch] text-lg leading-relaxed text-ink/75">
            Writing a great GitHub README takes time, expertise, and
            consistency. ReadmeGenAI automates the entire process — detecting
            your tech stack, summarising your project&rsquo;s purpose, and
            formatting everything to GitHub best practices.
          </p>

          <ul className="mt-8 space-y-2">
            {benefits.map((benefit, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 border-2 border-ink/20 bg-paper/60 p-3"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-ink bg-lime font-mono text-[10px] font-bold">
                  0{idx + 1}
                </span>
                <span className="text-[14px] leading-relaxed text-ink/75">
                  {benefit.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-2">
        {notes.map((note, idx) => (
          <div
            key={note.title}
            data-reveal
            style={{ "--reveal-delay": `${idx * 60}ms` } as React.CSSProperties}
            className="group flex flex-col gap-3 border-2 border-ink/25 p-5 transition-colors duration-200 hover:border-ink"
          >
            <div className="flex items-start justify-between gap-6">
              <h3 className="max-w-[26ch] text-[17px] font-black uppercase leading-tight tracking-[-0.01em]">
                {note.title}
              </h3>
              <ArrowUpRight
                size={15}
                className="mt-0.5 shrink-0 text-ink/30 transition-colors group-hover:text-accent"
              />
            </div>
            <p className="max-w-[48ch] text-sm leading-relaxed text-ink/65">
              {note.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
