import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const CTA = () => (
  <section className="relative overflow-hidden bg-accent text-ink">
    <div
      aria-hidden
      className="grid-bg-ink pointer-events-none absolute inset-0"
    />

    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="flex items-center justify-between gap-4 border-b-2 border-ink/25 py-4">
        <span className="label border-2 border-ink px-2 py-1.5">
          [06] Start
        </span>
        <span className="label text-ink/60">No account required</span>
      </div>

      <div className="grid grid-cols-1 items-end gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-8">
          <h2 className="text-[clamp(2.3rem,5.8vw,5rem)] font-black uppercase leading-[0.86] tracking-[-0.045em]">
            Your README is
            <br />
            <span className="-rotate-1 inline-block bg-ink px-[0.12em] pt-[0.03em] pb-[0.05em] leading-[0.78] text-lime">
              four seconds
            </span>
            <br />
            away.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[15px] leading-relaxed text-ink/75">
            Paste a URL, read the markdown, commit it. That&rsquo;s the whole
            workflow — and it beats the blank file you&rsquo;ve been avoiding
            since launch.
          </p>
        </div>

        <div className="flex flex-col items-start gap-6 md:col-span-4 md:items-end">
          <Link
            href="/generate"
            className="press group inline-flex items-center gap-3 border-2 border-ink bg-ink px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-lime shadow-[6px_6px_0_0_var(--paper)] hover:text-paper"
          >
            Generate a README
            <ArrowUpRight
              size={15}
              className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
          <Link
            href="/examples"
            className="label border-b-2 border-ink/40 pb-1 text-ink/70 transition-colors hover:border-ink hover:text-ink"
          >
            Or read six real ones →
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink/25 py-4">
        <span className="label text-ink/50">readme.md</span>
        <span className="label flex items-center gap-2 text-ink/50">
          <span className="h-2 w-2 bg-ink" />
          Gemini 3 Flash · Octokit
        </span>
      </div>
    </div>
  </section>
);
