import React from "react";

type Tone = "accent" | "lime";

interface StatusLog {
  title: string;
  command: string;
  lines: string[];
  error: string;
  suggestion: string;
}

interface StatusPageProps {
  index: string;
  status: string;
  tone?: Tone;
  title: React.ReactNode;
  lede: React.ReactNode;
  actions: React.ReactNode;
  log: StatusLog;
  extra?: React.ReactNode;
}

const toneClass: Record<Tone, string> = {
  accent: "border-accent text-accent",
  lime: "border-lime text-lime",
};

/**
 * Shared full-screen shell for error / forbidden / unauthorized states.
 * Same masthead, type scale and terminal panel as the home page so a broken
 * route still looks like it belongs to the product.
 */
export const StatusPage = ({
  index,
  status,
  tone = "accent",
  title,
  lede,
  actions,
  log,
  extra,
}: StatusPageProps) => (
  <div className="relative flex min-h-screen flex-col overflow-hidden bg-ink text-paper">
    <div
      aria-hidden
      className="grid-bg pointer-events-none absolute inset-0 opacity-70"
    />

    <main className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-16 sm:px-6">
      <span
        className={`label inline-block w-fit border-2 px-2 py-1.5 ${toneClass[tone]}`}
      >
        [{index}] {status}
      </span>

      <h1
        data-enter
        style={{ "--enter-delay": "80ms" } as React.CSSProperties}
        className="mt-8 max-w-[18ch] text-[clamp(2.6rem,8vw,5.6rem)] font-black uppercase leading-[0.82] tracking-[-0.05em]"
      >
        {title}
      </h1>

      <p
        data-enter
        style={{ "--enter-delay": "170ms" } as React.CSSProperties}
        className="mt-6 max-w-[54ch] text-[15px] leading-relaxed text-paper/55"
      >
        {lede}
      </p>

      <div
        data-enter
        style={{ "--enter-delay": "240ms" } as React.CSSProperties}
        className="mt-8 flex flex-col gap-3 sm:flex-row"
      >
        {actions}
      </div>

      <div
        data-enter
        style={{ "--enter-delay": "310ms" } as React.CSSProperties}
        className="mt-12 w-full max-w-2xl border-2 border-paper/25 bg-ink-2"
      >
        <div className="flex items-center justify-between border-b-2 border-paper/20 px-3 py-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 border border-accent bg-accent" />
            <span className="h-2.5 w-2.5 border border-paper/30 bg-paper/20" />
            <span className="h-2.5 w-2.5 border border-lime bg-lime" />
          </div>
          <span className="label text-paper/55">{log.title}</span>
        </div>

        <div className="space-y-2 p-4 font-mono text-[12px] leading-relaxed md:p-5">
          <p className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-lime">➜</span>
            <span>
              {log.command} <span className="text-paper/55">--current</span>
            </span>
          </p>
          {log.lines.map((line) => (
            <p key={line} className="text-paper/55">
              {line}
            </p>
          ))}
          <p className={`inline-block border px-2 py-0.5 ${toneClass[tone]}`}>
            ✗ {log.error}
          </p>
          <p className="text-lime/80">✓ {log.suggestion}</p>
        </div>
      </div>

      {extra ? <div className="mt-8 w-full max-w-2xl">{extra}</div> : null}
    </main>
  </div>
);
