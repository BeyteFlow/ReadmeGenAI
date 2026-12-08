"use client";

import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { Copy, Check, Download, FileCode } from "lucide-react";

export const MarkdownPreview = ({ content }: { content: string }) => {
  const [view, setView] = useState<"code" | "preview">("preview");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "README.md";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!content) return null;

  const tabClass = (active: boolean) =>
    `press border-2 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${
      active
        ? "border-ink bg-ink text-lime"
        : "border-ink/25 text-ink/65 hover:border-ink hover:text-ink"
    }`;

  return (
    <div className="mt-12 w-full border-2 border-paper bg-paper text-ink shadow-[8px_8px_0_0_var(--lime)]">
      <style jsx global>{`
        /* Fix for centered HTML in Markdown */
        .preview-content [align="center"] {
          display: block;
          text-align: center;
          margin: 0 auto;
        }
        .preview-content [align="center"] img {
          display: inline-block;
          margin: 0 4px;
        }

        /* Typography */
        .preview-content h1 {
          font-size: 1.9rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
          padding-bottom: 0.6rem;
          color: var(--ink);
          border-bottom: 2px solid rgba(12, 12, 10, 0.2);
        }
        .preview-content h2 {
          font-size: 1rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.02em;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
          color: var(--ink);
        }
        .preview-content h3 {
          font-size: 0.85rem;
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
          color: rgba(12, 12, 10, 0.8);
        }
        .preview-content p {
          margin-bottom: 1.1rem;
          color: rgba(12, 12, 10, 0.68);
          line-height: 1.7;
          font-size: 0.9rem;
        }
        .preview-content ul {
          list-style-type: square;
          margin-left: 1.3rem;
          margin-bottom: 1.1rem;
          color: rgba(12, 12, 10, 0.68);
          font-size: 0.9rem;
        }
        .preview-content li {
          margin-bottom: 0.35rem;
        }
        .preview-content a {
          color: var(--ink);
          text-decoration: underline;
          text-decoration-thickness: 2px;
          text-underline-offset: 3px;
        }
        .preview-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5rem 0;
          font-size: 0.8rem;
        }
        .preview-content th {
          background: var(--ink);
          color: var(--paper);
          padding: 0.6rem 0.75rem;
          text-align: left;
          font-family: var(--font-geist-mono), monospace;
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }
        .preview-content td {
          padding: 0.6rem 0.75rem;
          border-bottom: 1px solid rgba(12, 12, 10, 0.15);
          color: rgba(12, 12, 10, 0.7);
        }
        .preview-content pre {
          background: var(--ink);
          color: var(--lime);
          padding: 1rem;
          overflow-x: auto;
          margin-bottom: 1.2rem;
          font-size: 0.78rem;
          line-height: 1.65;
        }
        .preview-content pre code {
          background: transparent;
          color: inherit;
          padding: 0;
        }
        .preview-content code {
          background: rgba(12, 12, 10, 0.08);
          padding: 0.15rem 0.35rem;
          color: var(--ink);
          font-family: var(--font-geist-mono), monospace;
          font-size: 0.82em;
        }
        .preview-content blockquote {
          border-left: 4px solid var(--ink);
          padding-left: 1rem;
          margin-bottom: 1.2rem;
          color: rgba(12, 12, 10, 0.7);
        }
        .preview-content hr {
          border: 0;
          border-top: 2px solid rgba(12, 12, 10, 0.2);
          margin: 2rem 0;
        }
        .preview-content img {
          max-width: 100%;
        }
      `}</style>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink/20 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 border-2 border-ink/25 px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
            <FileCode size={12} /> readme.md
          </span>
          <div className="flex">
            <button
              onClick={() => setView("preview")}
              className={tabClass(view === "preview")}
            >
              Preview
            </button>
            <button
              onClick={() => setView("code")}
              className={`${tabClass(view === "code")} -ml-0.5`}
            >
              Code
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="press flex items-center gap-2 border-2 border-ink/25 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60 hover:border-ink hover:text-ink"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            onClick={handleDownload}
            className="press flex items-center gap-2 border-2 border-ink/25 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60 hover:border-ink hover:text-ink"
          >
            <Download size={12} />
            Download
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[22rem] p-5 md:p-8">
        {view === "code" ? (
          <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-ink/70">
            {content}
          </pre>
        ) : (
          <div className="preview-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw, rehypeSanitize]}
            >
              {content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};
