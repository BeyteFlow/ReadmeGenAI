"use client";

import React from "react";
import Link from "next/link";
import { Home, MoveLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/layout/StatusPage";

export default function NotFound() {
  return (
    <StatusPage
      index="404"
      status="Route not found"
      title={
        <>
          Lost in the
          <br />
          <span className="text-paper/55">codebase.</span>
        </>
      }
      lede="The page you're looking for doesn't exist. It might have been moved, deleted, or the repository was never initialized."
      actions={
        <>
          <Button variant="primary" asChild className="px-6 py-4">
            <Link href="/">
              <Home size={15} />
              Back to safety
            </Link>
          </Button>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="px-6 py-4"
          >
            <MoveLeft size={15} />
            Go back
          </Button>
        </>
      }
      log={{
        title: "error log",
        command: "readmegenai verify-route",
        lines: ["● Analyzing repository tree..."],
        error: "Component not found in ./pages or ./app",
        suggestion: "Return to root index",
      }}
    />
  );
}
