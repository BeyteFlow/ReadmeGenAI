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

const Copy = ({ hidden }: { hidden?: boolean }) => (
  <ul
    aria-hidden={hidden || undefined}
    className="flex shrink-0 items-center gap-6 pr-6"
  >
    {STACKS.map((stack) => (
      <li key={stack} className="flex items-center gap-6">
        <span className="whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/70">
          {stack}
        </span>
        <span className="text-[10px] text-accent">★</span>
      </li>
    ))}
  </ul>
);

export const Marquee = () => (
  <section
    aria-label="Supported stacks"
    className="flex items-stretch border-b-2 border-paper/20 bg-ink-2 py-3"
  >
    <span className="label hidden shrink-0 border-r-2 border-paper/20 px-4 text-paper/35 sm:flex sm:items-center">
      Reads
    </span>
    <div className="marquee-mask flex-1 overflow-hidden">
      <div className="marquee-track">
        <Copy />
        <Copy hidden />
      </div>
    </div>
  </section>
);
