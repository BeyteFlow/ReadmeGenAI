"use client";
import React from "react";
import { Github, FileText, Zap, Download } from "lucide-react";

export const QuickStart = () => {
  const steps = [
    {
      icon: <Github size={16} />,
      title: "Connect GitHub",
      desc: "Sign in with your GitHub account to access your repositories.",
    },
    {
      icon: <FileText size={16} />,
      title: "Select repository",
      desc: "Choose a repository, or paste any public GitHub URL.",
    },
    {
      icon: <Zap size={16} />,
      title: "Generate README",
      desc: "The AI reads your stack and writes the sections that fit it.",
    },
    {
      icon: <Download size={16} />,
      title: "Download & use",
      desc: "Copy the markdown, commit it, get on with your day.",
    },
  ];

  return (
    <section className="border-b-2 border-paper/20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 border-b-2 border-paper/20 py-4">
          <span className="label text-paper/45">Quick start</span>
          <span className="label text-paper/25">4 steps · about 2 minutes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <article
              key={s.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 55}ms` } as React.CSSProperties}
              className="group border-b-2 border-paper/20 p-6 transition-colors duration-200 hover:bg-paper hover:text-ink md:p-8 lg:border-r-2 lg:last:border-r-0"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[2.2rem] font-black leading-none tracking-[-0.04em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-10 w-10 items-center justify-center border-2 border-paper/25 text-lime transition-colors group-hover:border-ink group-hover:text-ink">
                  {s.icon}
                </span>
              </div>
              <h3 className="mt-8 text-[13px] font-black uppercase tracking-[0.02em]">
                {s.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-paper/55 group-hover:text-ink/65">
                {s.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
