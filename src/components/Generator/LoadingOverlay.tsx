"use client";

import { useState, useEffect } from "react";
import { Terminal, Code2, Cpu } from "lucide-react";
export default function LoadingOverlay() {
  const [loadingStep, setLoadingStep] = useState(0);

  const steps = [
    "Initializing neural engine...",
    "Scanning repository structure...",
    "Analyzing codebase patterns...",
    "Generating professional documentation...",
    "Finalizing markdown output...",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 800);

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="fixed inset-0 z-9999 flex flex-col items-center justify-center overflow-hidden bg-ink px-6 text-paper">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-70" />

      <main className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <span className="label border-2 border-paper/25 px-2 py-1.5 text-lime">
          [03] Working
        </span>

        <h1 className="mt-6 text-[clamp(2rem,5.5vw,3.6rem)] font-black uppercase leading-[0.86] tracking-[-0.045em]">
          Writing the
          <br />
          <span className="-rotate-1 inline-block bg-lime px-[0.12em] pt-[0.03em] pb-[0.05em] leading-[0.78] text-ink">
            readme
          </span>
          <br />
          now.
        </h1>

        <div className="mt-8 flex h-6 items-center gap-3">
          <span className="inline-block h-3 w-3 border-2 border-lime bg-lime motion-safe:animate-pulse" />
          <span
            className="label text-paper/60 duration-300 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1"
            aria-live="polite"
          >
            {steps[loadingStep]}
          </span>
        </div>

        {/* progress as boxes — indeterminate: the request can outlast the timer,
            so we never claim it is complete */}
        <div
          className="mt-8 flex w-full max-w-md gap-1.5"
          role="progressbar"
          aria-label="Generating README"
        >
          {steps.map((step, i) => (
            <span
              key={step}
              className={`h-2 flex-1 border-2 ${
                i <= loadingStep
                  ? "border-lime bg-lime"
                  : "border-paper/20 bg-transparent"
              }`}
            />
          ))}
        </div>

        {/* Simulation terminal */}
        <div className="mt-8 w-full border-2 border-paper/30 bg-ink-2 text-left">
          <div className="flex items-center justify-between border-b-2 border-paper/20 px-3 py-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 border border-accent bg-accent" />
              <span className="h-2.5 w-2.5 border border-paper/30 bg-paper/20" />
              <span className="h-2.5 w-2.5 border border-lime bg-lime" />
            </div>
            <span className="label flex items-center gap-2 text-paper/40">
              <Terminal size={11} />
              runtime status
            </span>
          </div>

          <div className="h-40 space-y-2 overflow-hidden p-4 font-mono text-[11px] leading-relaxed">
            <div className="flex gap-2">
              <span className="shrink-0 text-lime">[INFO]</span>
              <span className="text-paper/55">
                Loading generative weights... OK
              </span>
            </div>
            <div className="flex gap-2">
              <span className="shrink-0 text-lime">[INFO]</span>
              <span className="text-paper/55">
                Context window initialized (128k tokens)
              </span>
            </div>
            {loadingStep >= 1 && (
              <div className="flex gap-2 motion-safe:animate-in motion-safe:fade-in duration-300">
                <span className="shrink-0 text-lime">[OK]</span>
                <span className="text-paper/55">
                  Repository tree parsed: 42 files found
                </span>
              </div>
            )}
            {loadingStep >= 2 && (
              <div className="flex gap-2 motion-safe:animate-in motion-safe:fade-in duration-300">
                <span className="shrink-0 text-lime">[OK]</span>
                <span className="text-paper/55">
                  Exporting vector embeddings...
                </span>
              </div>
            )}
            {loadingStep >= 3 && (
              <div className="flex gap-2 motion-safe:animate-in motion-safe:fade-in duration-300">
                <span className="shrink-0 text-accent">[PROCESS]</span>
                <span className="text-paper/80 motion-safe:animate-pulse">
                  Generating README.md via LLM-v4...
                </span>
              </div>
            )}
            <div className="pt-1">
              <span className="text-lime">➜</span>
              <span className="ml-1 inline-block h-3.5 w-2 bg-paper/40 align-middle motion-safe:animate-pulse" />
            </div>
          </div>
        </div>

        {/* Hints */}
        <div className="mt-6 grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="flex items-center gap-3 border-2 border-paper/20 p-3 text-left">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-paper/25 text-lime">
              <Cpu size={14} />
            </span>
            <div>
              <h4 className="label text-paper/45">Pro tip</h4>
              <p className="mt-1 text-[11px] text-paper/50">
                Add a .readmegenai config for custom styles.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-2 border-paper/20 p-3 text-left">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-paper/25 text-lime">
              <Code2 size={14} />
            </span>
            <div>
              <h4 className="label text-paper/45">Integration</h4>
              <p className="mt-1 text-[11px] text-paper/50">
                Supports JS, Python, Go, and Rust natively.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
