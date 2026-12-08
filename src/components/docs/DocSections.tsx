"use client";
import React from "react";
import { Rocket, Settings, HelpCircle } from "lucide-react";

export const DocSections = () => {
  const sections = [
    {
      title: "Getting started",
      icon: <Rocket size={16} />,
      items: [
        "Sign in via GitHub OAuth",
        "Paste repository SSH or HTTPS URL",
        "Auto-detect project frameworks",
        "Initialize README metadata",
      ],
    },
    {
      title: "Configuration",
      icon: <Settings size={16} />,
      items: [
        "Custom prompt engineering",
        "Toggle badge visibility",
        "Select documentation language",
        "Choose visual layout styles",
      ],
    },
    {
      title: "Troubleshooting",
      icon: <HelpCircle size={16} />,
      items: [
        "API rate limit handling",
        "Private repo access guides",
        "Markdown rendering fixes",
        "Version control integration",
      ],
    },
  ];

  return (
    <section className="border-b-2 border-paper/20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 border-b-2 border-paper/20 py-4">
          <span className="label text-paper/45">Reference</span>
          <span className="label text-paper/25">Everything you need</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {sections.map((section, i) => (
            <article
              key={section.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
              className="group grid grid-rows-[auto_1fr] border-b-2 border-paper/20 p-6 transition-colors duration-200 hover:bg-paper hover:text-ink md:border-b-0 md:border-r-2 md:border-paper/20 md:p-8 md:last:border-r-0"
            >
              <header className="flex items-center gap-3 border-b-2 border-paper/15 pb-4 group-hover:border-ink/20">
                <span className="flex h-9 w-9 items-center justify-center border-2 border-paper/25 text-lime transition-colors group-hover:border-ink group-hover:text-ink">
                  {section.icon}
                </span>
                <h3 className="text-[13px] font-black uppercase tracking-[0.02em]">
                  {section.title}
                </h3>
                <span className="label ml-auto text-paper/25 group-hover:text-ink/30">
                  0{i + 1}
                </span>
              </header>

              <ul className="mt-4 divide-y divide-paper/10 group-hover:divide-ink/15">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 py-2.5 text-[13px] leading-relaxed text-paper/60 group-hover:text-ink/70"
                  >
                    <span className="text-accent group-hover:text-ink">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
