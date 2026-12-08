"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import { Github, LogIn, LogOut } from "lucide-react";

type GitHubLoginButtonProps = {
  onBeforeSignIn?: () => void;
  showScopeNote?: boolean;
  compact?: boolean;
};

const base =
  "press inline-flex min-h-9 shrink-0 items-center justify-center gap-2 border-2 px-3 py-2 font-mono text-[10px] font-bold uppercase leading-none tracking-[0.14em]";

export default function GitHubLoginButton({
  onBeforeSignIn,
  showScopeNote = false,
  compact = false,
}: GitHubLoginButtonProps) {
  const { data: session, status } = useSession();
  const displayName =
    session?.user?.name || session?.user?.email || "GitHub user";

  if (status === "loading") return null;

  if (session) {
    return (
      <div className="flex min-w-0 flex-wrap items-center justify-end gap-2">
        <div className="hidden min-h-9 items-center gap-2 border-2 border-lime/40 bg-lime/15 px-3 py-2 text-lime sm:inline-flex">
          <Github size={12} className="shrink-0" />
          <span className="max-w-[150px] truncate text-[10px] uppercase tracking-[0.1em]">
            {displayName}
          </span>
        </div>
        <button
          onClick={() => signOut()}
          className={`${base} border-paper/35 text-paper/70 hover:border-paper hover:text-paper`}
        >
          <LogOut size={12} className="shrink-0" />
          <span>{compact ? "Out" : "Sign out"}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col items-end gap-2 sm:items-center">
      <button
        onClick={() => {
          onBeforeSignIn?.();
          signIn("github");
        }}
        className={`${base} border-paper/35 text-paper/80 hover:border-paper hover:text-paper`}
      >
        <Github size={13} className="shrink-0" />
        {!compact && <LogIn size={12} className="shrink-0" />}
        <span>{compact ? "Login" : "Login with GitHub"}</span>
      </button>
      {showScopeNote && (
        <p className="max-w-[240px] text-right font-mono text-[10px] leading-relaxed text-paper/55 sm:text-left">
          We request GitHub&apos;s &ldquo;repo&rdquo; scope to read private repo
          contents for README generation.
        </p>
      )}
    </div>
  );
}
