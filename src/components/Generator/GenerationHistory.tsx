"use client";

import React, { useState } from "react";
import { ChevronDown, Clock, History, RotateCcw, Trash2 } from "lucide-react";
import type { GenerationHistoryEntry } from "@/lib/generationHistory";

interface GenerationHistoryProps {
  entries: GenerationHistoryEntry[];
  activeEntryId?: string;
  onRestore: (entry: GenerationHistoryEntry) => void;
  onDelete: (entryId: string) => void;
  onClearAll: () => void;
}

function formatRelativeTime(timestamp: number): string {
  const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSeconds < 60) return "just now";

  const minutes = Math.floor(diffSeconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export const GenerationHistory = ({
  entries,
  activeEntryId,
  onRestore,
  onDelete,
  onClearAll,
}: GenerationHistoryProps) => {
  const [open, setOpen] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);

  if (entries.length === 0) return null;

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setConfirmClear(false);
    onClearAll();
  };

  return (
    <div className="w-full border-2 border-paper/25">
      <div className="flex items-center justify-between gap-4 border-b-2 border-paper/20 px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/70 transition-colors hover:text-paper"
        >
          <History size={14} className="text-lime" />
          Recent generations
          <span className="text-paper/35">({entries.length})</span>
          <ChevronDown
            size={13}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {confirmClear ? (
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
            <span className="text-paper/45">Clear all?</span>
            <button
              type="button"
              onClick={handleClear}
              className="font-bold text-accent hover:text-paper"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="text-paper/50 hover:text-paper"
            >
              No
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/35 transition-colors hover:text-accent"
          >
            <Trash2 size={12} />
            Clear history
          </button>
        )}
      </div>

      {open && (
        <ul className="divide-y-2 divide-paper/10">
          {entries.map((entry) => {
            const isActive = entry.id === activeEntryId;
            return (
              <li
                key={entry.id}
                className={`group flex items-center ${isActive ? "bg-lime text-ink" : "hover:bg-paper hover:text-ink"}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onRestore(entry);
                  }}
                  className={`flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left transition-colors ${
                    isActive
                      ? "text-ink"
                      : "text-paper/70 group-hover:text-ink"
                  }`}
                >
                  <RotateCcw
                    size={13}
                    className={`shrink-0 ${isActive ? "text-ink" : "text-paper/35 group-hover:text-ink/50"}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-mono text-[11px]">
                      {entry.url}
                    </span>
                    <span
                      className={`mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                        isActive
                          ? "text-ink/60"
                          : "text-paper/35 group-hover:text-ink/45"
                      }`}
                    >
                      <Clock size={10} />
                      {formatRelativeTime(entry.createdAt)}
                      <span className="sr-only">generated</span>
                    </span>
                  </span>
                  <span
                    className={`shrink-0 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                      isActive
                        ? "border-ink/30 text-ink/70"
                        : "border-paper/20 text-paper/45 group-hover:border-ink/25 group-hover:text-ink/50"
                    }`}
                  >
                    {entry.language}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(entry.id)}
                  aria-label={`Delete generation for ${entry.url}`}
                  title="Delete generation"
                  className={`mr-3 shrink-0 border-2 border-transparent p-1.5 opacity-0 transition-colors hover:text-accent focus:opacity-100 group-hover:opacity-100 ${
                    isActive
                      ? "text-ink/50"
                      : "text-paper/40 group-hover:text-ink/40 hover:border-accent/40"
                  }`}
                >
                  <Trash2 size={13} />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <p className="border-t-2 border-paper/15 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/30">
        Saved only in this browser on this device
      </p>
    </div>
  );
};

export default GenerationHistory;
