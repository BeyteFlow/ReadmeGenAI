import React from "react";
import { ArrowRight, Check, Copy } from "lucide-react";

const Row = ({ n, children }: { n: number; children?: React.ReactNode }) => (
  <div className="flex gap-3">
    <span className="w-4 shrink-0 select-none text-right text-paper/20">
      {n}
    </span>
    <span className="min-w-0 whitespace-pre">{children}</span>
  </div>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="border-2 border-ink/25 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-ink/70">
    {children}
  </span>
);

export const ReadmeArtifact = () => (
  <section className="relative overflow-hidden bg-lime text-ink">
    <div
      aria-hidden
      className="grid-bg-ink pointer-events-none absolute inset-0"
    />

    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink/25 py-6">
        <div className="flex items-baseline gap-3">
          <span className="label border-2 border-ink px-2 py-1.5">[02]</span>
          <h2 className="text-2xl font-black uppercase tracking-[-0.02em] sm:text-3xl">
            The artifact
          </h2>
        </div>
        <p className="label text-ink/60">
          Plain markdown in → documented project out
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 py-6 lg:grid-cols-2 lg:gap-6 lg:py-8">
        {/* source */}
        <div className="scan relative overflow-hidden border-2 border-ink bg-ink p-5 text-paper shadow-[6px_6px_0_0_var(--ink)] sm:p-6">
          <div className="mb-5 flex items-center justify-between border-b-2 border-paper/15 pb-3">
            <span className="label text-paper/40">
              readme.md <span className="text-paper/20">/ raw</span>
            </span>
            <span className="flex items-center gap-2">
              <Check size={12} className="text-lime" />
              <span className="label text-lime">in 4.2s</span>
            </span>
          </div>

          <div className="space-y-[5px] overflow-x-auto overflow-y-hidden font-mono text-[11.5px] leading-[1.6] text-paper/70 sm:text-xs">
            <Row n={1}>
              <span className="text-paper/25">#</span>{" "}
              <span className="text-paper">awesome-project</span>
            </Row>
            <Row n={2} />
            <Row n={3}>
              <span className="text-paper/25">
                [![CI](https://img.shields.io/badge/build-passing
              </span>
            </Row>
            <Row n={4}>
              <span className="text-paper/25">
                [![License](https://img.shields.io/badge/license-MIT
              </span>
            </Row>
            <Row n={5} />
            <Row n={6}>
              <span className="text-paper/25">&gt;</span>{" "}
              <span className="text-paper/55">
                A production-grade starter kit for teams that ship.
              </span>
            </Row>
            <Row n={7} />
            <Row n={8}>
              <span className="text-lime">##</span>{" "}
              <span className="text-paper">Overview</span>
            </Row>
            <Row n={9} />
            <Row n={10}>
              <span className="text-paper/55">
                Ships auth, billing and docs out of the box — the
              </span>
            </Row>
            <Row n={11}>
              <span className="text-paper/55">
                template you would have written anyway.
              </span>
            </Row>
            <Row n={12} />
            <Row n={13}>
              <span className="text-lime">##</span>{" "}
              <span className="text-paper">Install</span>
            </Row>
            <Row n={14} />
            <Row n={15}>
              <span className="bg-paper/10 px-1 text-lime">
                pnpm add awesome-project
              </span>
            </Row>
            <Row n={16} />
            <Row n={17}>
              <span className="text-lime">##</span>{" "}
              <span className="text-paper">Usage</span>
            </Row>
            <Row n={18} />
            <Row n={19}>
              <span className="text-paper/35">
                {"import { createApp } from"}
              </span>
            </Row>
            <Row n={20}>
              <span className="text-lime/85">createApp</span>
              <span className="text-paper/35">{"({ telemetry: true })"}</span>
            </Row>
            <Row n={21} />
            <Row n={22}>
              <span className="text-paper/25">
                {"<!-- written by readmegen.ai -->"}
              </span>
            </Row>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink to-transparent" />
        </div>

        {/* rendered */}
        <div className="scan relative flex flex-col overflow-hidden border-2 border-ink bg-paper text-ink shadow-[6px_6px_0_0_var(--ink)]">
          <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
            <span className="label text-ink/50">
              Preview <span className="text-ink/25">/ gfm</span>
            </span>
            <span className="flex items-center gap-2 text-ink/50">
              <Copy size={12} />
              <span className="label">Copy markdown</span>
            </span>
          </div>

          <div className="flex-1 px-5 py-6 sm:px-7">
            <p className="label mb-3 flex items-center gap-2 text-ink/50">
              <span className="h-1.5 w-1.5 bg-accent" />
              BeyteFlow / awesome-project
            </p>

            <h3 className="text-3xl font-black uppercase leading-none tracking-[-0.03em] sm:text-4xl">
              awesome-project
            </h3>
            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-ink/65">
              A production-grade starter kit for teams that ship.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              <Badge>build passing</Badge>
              <Badge>MIT</Badge>
              <Badge>v2.4.0</Badge>
              <Badge>typescript</Badge>
            </div>

            <div className="mt-6 border-t-2 border-ink/15">
              <div className="py-4">
                <h4 className="label text-ink/50">Overview</h4>
                <p className="mt-2 max-w-[46ch] text-[13px] leading-relaxed text-ink/70">
                  Ships auth, billing and docs out of the box — the template you
                  would have written anyway, minus the weekend it costs.
                </p>
              </div>

              <div className="border-t-2 border-ink/15 py-4">
                <h4 className="label text-ink/50">Install</h4>
                <div className="mt-2 flex items-center justify-between gap-4 border-2 border-ink bg-ink px-3 py-2 font-mono text-[11px] text-lime">
                  <span>
                    <span className="text-paper/40">$</span> pnpm add
                    awesome-project
                  </span>
                  <Copy size={11} className="shrink-0 text-paper/50" />
                </div>
              </div>

              <div className="border-t-2 border-ink/15 py-4">
                <h4 className="label text-ink/50">Contributing</h4>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/65">
                  Issues and pull requests are welcome. Read CONTRIBUTING.md
                  before opening one.
                </p>
              </div>

              <div className="flex items-center justify-between border-t-2 border-ink/15 pt-4">
                <span className="label text-ink/45">MIT © 2026 BeyteFlow</span>
                <span className="label flex items-center gap-1.5 text-ink/45">
                  Read the rest
                  <ArrowRight size={11} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t-2 border-ink/25 py-4">
        {[
          "GFM compliant",
          "Stack badges",
          "Install + usage",
          "License & contributing",
          "Copy as markdown",
        ].map((item) => (
          <span
            key={item}
            className="label flex items-center gap-2 text-ink/60"
          >
            <span className="text-accent">✕</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  </section>
);
