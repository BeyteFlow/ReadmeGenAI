import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "../ui/Button";

const README_FACTS = [
  { value: "4s", label: "Median run" },
  { value: "100%", label: "Free tier" },
  { value: "Gemini", label: "Engine" },
];

export const Hero = () => (
  <section className="relative overflow-hidden border-b-2 border-paper/20">
    <div
      aria-hidden
      className="grid-bg grid-drift pointer-events-none absolute inset-0"
    />

    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
      <div
        data-enter
        style={{ "--enter-delay": "0ms" } as React.CSSProperties}
        className="flex items-center justify-between gap-4 border-b-2 border-paper/20 pt-24 pb-3 md:pt-28"
      >
        <span className="label border-2 border-paper/30 px-2 py-1.5 text-paper/60">
          <span className="text-lime">[01]</span> AI documentation engine
        </span>
        <span className="label hidden text-paper/30 sm:block">
          reads public repos — writes markdown
        </span>
      </div>

      <div className="scroll-recede grid grid-cols-12 gap-x-8 gap-y-12 py-12 md:py-16">
        <div className="col-span-12 lg:col-span-8">
          <h1
            data-enter="settle"
            style={{ "--enter-delay": "80ms" } as React.CSSProperties}
            className="text-[clamp(2.6rem,6.9vw,6.1rem)] font-black uppercase leading-[0.86] tracking-[-0.045em]"
          >
            Stop writing
            <br />
            <span className="-rotate-1 inline-block border-2 border-lime bg-lime px-2 text-ink">
              READMEs
            </span>
            <br />
            by hand.
          </h1>

          <div
            data-enter
            style={{ "--enter-delay": "200ms" } as React.CSSProperties}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button asChild className="px-6 py-4">
              <Link href="/generate">
                Generate a README
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
            <Button asChild variant="outline" className="px-6 py-4">
              <Link href="/examples">See real output</Link>
            </Button>
          </div>
        </div>

        <div className="col-span-12 flex flex-col justify-end gap-6 lg:col-span-4">
          <p
            data-enter
            style={{ "--enter-delay": "160ms" } as React.CSSProperties}
            className="text-[15px] leading-relaxed text-paper/65"
          >
            ReadmeGenAI is an AI README generator for GitHub. Paste a repository
            URL — it reads your code, detects the stack, and writes
            documentation a stranger can actually follow.
          </p>

          <dl
            data-enter
            style={{ "--enter-delay": "240ms" } as React.CSSProperties}
            className="grid grid-cols-3 gap-2"
          >
            {README_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="border-2 border-paper/25 p-2.5"
              >
                <dt className="font-mono text-base font-bold leading-none">
                  {fact.value}
                </dt>
                <dd className="label mt-2 text-paper/40">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* the one input */}
      <div
        data-enter
        style={{ "--enter-delay": "320ms" } as React.CSSProperties}
        className="pb-4"
      >
        <Link
          href="/generate"
          className="press group flex flex-col overflow-hidden border-2 border-lime bg-paper text-ink shadow-[10px_10px_0_0_var(--lime)] sm:flex-row sm:items-stretch"
        >
          <div className="flex flex-1 items-center gap-2 px-4 py-4">
            <Github size={16} className="shrink-0 text-ink/50" />
            <span className="label shrink-0 text-ink/50">github.com/</span>
            <span className="truncate font-mono text-sm font-medium">
              BeyteFlow/ReadmeGenAI
            </span>
            <span className="caret ml-0.5 inline-block h-4 w-[8px] shrink-0 bg-accent" />
            <span className="label ml-auto hidden shrink-0 text-ink/40 lg:block">
              enter ↵
            </span>
            <span className="label hidden shrink-0 border-2 border-ink/30 px-1.5 py-1 text-ink/60 sm:block">
              free
            </span>
          </div>
          <span className="flex items-center justify-center gap-2 border-t-2 border-ink bg-ink px-6 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-lime transition-colors group-hover:bg-accent group-hover:text-ink sm:border-l-2 sm:border-t-0">
            Generate
            <ArrowUpRight size={14} />
          </span>
        </Link>
        <p className="label pb-4 pt-5 text-paper/30">
          No signup · any public repo · plain markdown out
        </p>
      </div>
    </div>
  </section>
);
