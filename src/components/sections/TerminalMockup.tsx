import React from "react";

export const TerminalMockup = () => (
  <div className="mx-auto mt-16 max-w-4xl border-2 border-paper/30 bg-ink-2">
    <div className="flex items-center justify-between border-b-2 border-paper/25 px-4 py-3">
      <div className="flex gap-2">
        <div className="h-2.5 w-2.5 bg-accent" />
        <div className="h-2.5 w-2.5 bg-paper/30" />
        <div className="h-2.5 w-2.5 bg-lime" />
      </div>
      <div className="label text-paper/30">bash — readme-generator</div>
    </div>

    <div className="p-6 text-left font-mono text-xs leading-relaxed sm:p-8 sm:text-sm">
      <div className="flex gap-3">
        <span className="font-bold text-lime">➜</span>
        <span className="text-paper/80">npx readmegenai init</span>
      </div>

      <div className="mt-4 space-y-1">
        <p className="flex items-center gap-2 text-paper/70">
          <span className="caret inline-block h-2 w-2 bg-accent" />
          Analyzing codebase...
        </p>
        <p className="text-paper/40">✓ Detected Next.js 16 &amp; TailwindCSS</p>
        <p className="text-paper/40">✓ Parsed 14 API endpoints</p>
        <p className="text-paper/40">
          ✓ Metadata successfully pulled from Octokit
        </p>
      </div>

      <div className="mt-6 border-2 border-lime bg-lime px-3 py-2 text-ink">
        <p className="font-bold">✨ README.md generated successfully!</p>
      </div>

      <div className="mt-6 flex gap-3">
        <span className="font-bold text-lime">➜</span>
        <span className="caret inline-block h-4 w-2 bg-paper/50" />
      </div>
    </div>
  </div>
);
