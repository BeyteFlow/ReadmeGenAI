import React from "react";

interface PageHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  lede: string;
  meta?: string;
}

/**
 * Shared masthead for the inner pages (features, docs, examples, generate).
 * Same structure as the home hero so the site reads as one system: index tag,
 * hairline rule, oversized uppercase headline, lede in the outer column.
 */
export const PageHeader = ({
  index,
  label,
  title,
  lede,
  meta,
}: PageHeaderProps) => (
  <section className="relative overflow-hidden border-b-2 border-paper/20 pt-16">
    <div
      aria-hidden
      className="grid-bg grid-drift pointer-events-none absolute inset-0"
    />

    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
      <div
        data-enter
        className="flex items-center justify-between gap-4 border-b-2 border-paper/20 py-4"
      >
        <span className="label border-2 border-paper/25 px-2 py-1.5 text-lime">
          [{index}] {label}
        </span>
        {meta ? <span className="label text-paper/35">{meta}</span> : null}
      </div>

      <div className="grid grid-cols-1 gap-8 py-14 md:grid-cols-12 md:py-20">
        <h1
          data-enter
          style={{ "--enter-delay": "80ms" } as React.CSSProperties}
          className="col-span-12 text-[clamp(2.4rem,6.2vw,5rem)] font-black uppercase leading-[0.86] tracking-[-0.045em] md:col-span-7"
        >
          {title}
        </h1>
        <p
          data-enter
          style={{ "--enter-delay": "180ms" } as React.CSSProperties}
          className="col-span-12 max-w-[48ch] self-end text-[15px] leading-relaxed text-paper/55 md:col-span-5"
        >
          {lede}
        </p>
      </div>
    </div>
  </section>
);
