"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Home, RefreshCw, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/layout/StatusPage";

interface ErrorProps {
  error?: Error & { digest?: string };
  reset?: () => void;
}

export default function App({ error, reset }: ErrorProps) {
  const [errorTime] = useState(
    () => new Date().toISOString().split("T")[1].split(".")[0],
  );

  useEffect(() => {
    if (error) {
      console.error("Captured Error:", error);
    }
  }, [error]);

  // Fallback values in case props are undefined during a manual preview or direct render
  const errorMessage =
    error?.message || "An unexpected system interruption occurred.";
  const errorDigest = error?.digest || "N/A";
  const handleReset = reset || (() => window.location.reload());

  return (
    <StatusPage
      index="500"
      status="Runtime exception"
      title={
        <>
          Something went
          <br />
          <span className="text-paper/30">wrong.</span>
        </>
      }
      lede="An unexpected error occurred during the generation process. The codebase stays secure; the current operation was halted."
      actions={
        <>
          <Button variant="primary" onClick={handleReset} className="px-6 py-4">
            <RefreshCw size={15} />
            Try again
          </Button>
          <Button variant="outline" asChild className="px-6 py-4">
            <Link href="/">
              <Home size={15} />
              Return home
            </Link>
          </Button>
        </>
      }
      log={{
        title: "stack trace snapshot",
        command: "readmegenai diagnose",
        lines: [`● digest: ${errorDigest} · at ${errorTime} UTC`],
        error: errorMessage,
        suggestion:
          process.env.NODE_ENV === "development"
            ? "Workspace state preserved. Ready for manual reset."
            : "Retry the operation, or return home.",
      }}
      extra={
        <div className="flex items-center gap-3 border-2 border-paper/20 p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-paper/25 text-accent">
            <ShieldAlert size={15} />
          </span>
          <p className="text-[12px] leading-relaxed text-paper/55">
            Your code was not compromised during this crash. Nothing was stored.
          </p>
        </div>
      }
    />
  );
}
