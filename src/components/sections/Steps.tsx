import React from "react";

const STEPS = [
  {
    n: "01",
    title: "Paste the repo",
    body: "Drop in any public GitHub URL. No install, no config file, no CLI to learn — the input is the address bar of your project.",
    meta: "owner/project",
  },
  {
    n: "02",
    title: "We read the code",
    body: "The generator pulls metadata and the tree through Octokit, then reads your manifest to name the frameworks, scripts and entry points.",
    meta: "manifests + deps",
  },
  {
    n: "03",
    title: "Ship the README",
    body: "Gemini writes the sections, badges and code blocks. Copy it into your repository, or keep editing markdown like a normal person.",
    meta: "README.md",
  },
];

export const Steps = () => (
  <section id="how" className="border-b-2 border-paper/20">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-paper/20 py-6">
        <div className="flex items-baseline gap-3">
          <span className="label border-2 border-paper/30 px-2 py-1.5 text-paper/60">
            [03]
          </span>
          <h2 className="text-2xl font-black uppercase tracking-[-0.02em] sm:text-3xl">
            Three moves
          </h2>
        </div>
        <p className="label text-paper/35">Roughly four seconds, end to end</p>
      </div>

      <div className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-3">
        {STEPS.map((step, i) => (
          <div
            key={step.n}
            data-reveal
            style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
            className="group flex flex-col border-2 border-paper/30 p-5 transition-colors duration-200 hover:border-lime"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center border-2 border-paper/40 font-mono text-lg font-bold text-paper/70 transition-colors duration-200 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                {step.n}
              </span>
              <span className="label text-paper/25">{step.meta}</span>
            </div>
            <h3 className="mt-6 text-xl font-black uppercase tracking-[-0.01em]">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/50">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
