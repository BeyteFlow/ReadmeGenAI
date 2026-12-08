"use client";

import React from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Home, LogIn } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/layout/StatusPage";

export default function Unauthorized() {
  return (
    <StatusPage
      index="401"
      status="Authentication required"
      tone="lime"
      title={
        <>
          Identity check
          <br />
          <span className="text-paper/55">failed.</span>
        </>
      }
      lede="You need to sign in before accessing this area. Authenticate with GitHub to continue where you left off."
      actions={
        <>
          <Button
            variant="primary"
            onClick={() => signIn("github")}
            className="px-6 py-4"
          >
            <LogIn size={15} />
            Sign in with GitHub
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
        title: "auth log",
        command: "readmegenai verify-session",
        lines: ["● Checking for active session..."],
        error: "No authenticated session found",
        suggestion: "Authenticate with GitHub",
      }}
    />
  );
}
