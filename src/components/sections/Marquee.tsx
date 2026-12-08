import React from "react";

const STACKS = [
  "Next.js",
  "React",
  "TypeScript",
  "Vue",
  "Svelte",
  "Astro",
  "Python",
  "Django",
  "FastAPI",
  "Go",
  "Rust",
  "Rails",
  "Kotlin",
  "Swift",
  "Docker",
  "Tailwind",
  "Prisma",
  "Postgres",
];

const SECTIONS = [
  "Title",
  "Stack badges",
  "Overview",
  "Install",
  "Usage",
  "Screenshots",
  "Contributing",
  "License",
  "GFM tables",
  "Copy as markdown",
  "13 languages",
];

const Copy = ({
  items,
  hidden,
  tone = "ink",
}: {
  items: string[];
  hidden?: boolean;
  tone?: "ink" | "paper";
}) => (
  <ul
    aria-hidden={hidden || undefined}
    className="flex shrink-0 items-center gap-6 pr-6"
  >
    {items.map((item) => (
      <li key={item} className="flex items-center gap-6">
        <span
          className={`whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${
            tone === "ink" ? "text-paper/70" : "text-ink/70"
          }`}
        >
          {item}
        </span>
        <span
          className={`text-[10px] ${tone === "ink" ? "text-accent" : "text-ink"}`}
        >
          ★
        </span>
      </li>
    ))}
  </ul>
);

export const Marquee = () => (
  <section
    aria-label="Supported stacks and sections"
    className="border-b-2 border-paper/20"
  >
    <div className="flex items-stretch bg-ink-2 py-3">
      <span className="label hidden shrink-0 border-r-2 border-paper/20 px-4 text-paper/55 sm:flex sm:items-center">
        Reads
      </span>
      <div className="marquee-mask flex-1 overflow-hidden">
        <div className="marquee-track">
          <Copy items={STACKS} />
          <Copy items={STACKS} hidden />
        </div>
      </div>
    </div>

    <div className="flex items-stretch border-t-2 border-paper/20 bg-paper py-3">
      <span className="label hidden shrink-0 border-r-2 border-ink/25 px-4 text-ink/65 sm:flex sm:items-center">
        Writes
      </span>
      <div className="marquee-mask flex-1 overflow-hidden">
        <div className="marquee-track reverse">
          <Copy items={SECTIONS} tone="paper" />
          <Copy items={SECTIONS} tone="paper" hidden />
        </div>
      </div>
    </div>
  </section>
);
