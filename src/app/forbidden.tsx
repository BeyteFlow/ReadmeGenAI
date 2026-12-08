"use client";

import React from "react";
import Link from "next/link";
import { Home, MoveLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusPage } from "@/components/layout/StatusPage";

export default function Forbidden() {
  return (
    <StatusPage
      index="403"
      status="Access forbidden"
      title={
        <>
          Permissions
          <br />
          <span className="text-paper/55">denied.</span>
        </>
      }
      lede="You don't have permission to access this resource. This area is restricted to authorized accounts."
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
        title: "acl log",
        command: "readmegenai check-access",
        lines: ["● Evaluating access control list..."],
        error: "Permission denied for this request",
        suggestion: "Verify your GitHub scope",
      }}
    />
  );
}
