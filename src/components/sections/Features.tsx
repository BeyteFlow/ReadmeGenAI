import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export const Features = ({ items }: { items: FeatureItem[] }) => (
  <section id="features" className="border-b-2 border-paper/20">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-paper/20 py-6">
        <div className="flex items-baseline gap-3">
          <span className="label border-2 border-paper/30 px-2 py-1.5 text-paper/60">
            [04]
          </span>
          <h2 className="max-w-[24ch] text-2xl font-black uppercase leading-[0.95] tracking-[-0.02em] sm:text-3xl">
            Everything an AI README generator should do
          </h2>
        </div>
        <p className="max-w-[42ch] text-sm leading-relaxed text-paper/55">
          Context detection, clean markdown, GitHub conventions. The boring
          parts of documentation, handled before you open the file.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
        {items.map((feature, idx) => (
          <div
            key={idx}
            data-reveal
            style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
            className="group flex flex-col gap-6 border-2 border-paper/30 p-5 transition-colors duration-200 hover:border-ink hover:bg-paper hover:text-ink md:justify-between md:p-6"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center border-2 border-paper/40 text-paper/70 transition-colors duration-200 group-hover:border-ink group-hover:bg-lime group-hover:text-ink">
                {feature.icon}
              </span>
              <span className="font-mono text-[11px] font-bold text-paper/55 group-hover:text-ink/65">
                0{idx + 1}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-[-0.01em]">
                {feature.title}
              </h3>
              <p className="mt-2.5 max-w-[36ch] text-sm leading-relaxed text-paper/55 group-hover:text-ink/65">
                {feature.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t-2 border-paper/20">
        <Link
          href="/features"
          className="group flex items-center justify-between py-5"
        >
          <span className="label text-paper/55 transition-colors group-hover:text-paper">
            Full feature list
          </span>
          <ArrowUpRight
            size={16}
            className="text-paper/55 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
          />
        </Link>
      </div>
    </div>
  </section>
);
