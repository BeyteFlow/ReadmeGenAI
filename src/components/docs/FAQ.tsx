"use client";
import React from "react";
import { HelpCircle } from "lucide-react";

export const FAQ = () => {
  const faqs = [
    {
      q: "How does the AI analyze my code?",
      a: "We use AST parsing and heuristic analysis to identify entry points and dependencies without storing your actual source code.",
    },
    {
      q: "Can I use this for private repos?",
      a: "Yes, by connecting your GitHub account, we can securely analyze private repositories with your permission.",
    },
  ];

  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 border-b-2 border-ink/20 py-4">
          <span className="label text-ink/50">Questions</span>
          <span className="label text-ink/30">Asked before signing in</span>
        </div>

        <div className="grid grid-cols-1 gap-0 py-10 md:py-14">
          {faqs.map((faq, i) => (
            <article
              key={faq.q}
              data-reveal
              style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
              className="grid grid-cols-1 gap-4 border-b-2 border-ink/15 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="flex items-start gap-3 md:col-span-5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink/30">
                  <HelpCircle size={15} />
                </span>
                <h3 className="text-[15px] font-black uppercase leading-snug tracking-[-0.01em]">
                  {faq.q}
                </h3>
              </div>
              <p className="text-[14px] leading-relaxed text-ink/65 md:col-span-7">
                {faq.a}
              </p>
            </article>
          ))}

          <p className="pt-6 text-[13px] text-ink/45">
            Still stuck?{" "}
            <a
              href="https://github.com/BeyteFlow/ReadmeGenAI/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-accent"
            >
              Open an issue
            </a>{" "}
            — it gets read.
          </p>
        </div>
      </div>
    </section>
  );
};
