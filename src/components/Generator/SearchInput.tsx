"use client";
import React, { useState } from "react";
import { Loader2, Github, AlertCircle, ShieldAlert } from "lucide-react";
import GitHubLoginButton from "../GitHubLoginButton";

interface SearchInputProps {
  onGenerate: (url: string, language: string, ackPrivateRepo: boolean) => void;
  onClearPrivateRepoConsent: () => void;
  isLoading: boolean;
  initialValue?: string; // optional initial value
  initialLanguage?: string; // optional initial language
  ariaLabel?: string; // optional aria-label for accessibility
  serverError?: string | null;
  authRequired?: boolean;
  serverErrorCode?: string | null;
  privateRepoConsentRequired?: boolean;
}

/**
 * SearchInput Component
 * Renders a responsive form for GitHub URL input and language selection.
 *
 * @param {SearchInputProps} props - The component props.
 * @returns {JSX.Element} The rendered search input form.
 */
export const SearchInput = ({
  onGenerate,
  onClearPrivateRepoConsent,
  isLoading,
  initialValue,
  initialLanguage,
  ariaLabel,
  serverError,
  authRequired = false,
  serverErrorCode = null,
  privateRepoConsentRequired = false,
}: SearchInputProps) => {
  // Initialize state directly from initialValue once
  const [url, setUrl] = useState(initialValue || "");
  const [language, setLanguage] = useState(initialLanguage || "English");
  const [error, setError] = useState<string | null>(null);
  const [ackPrivateRepo, setAckPrivateRepo] = useState(false);

  const languages = [
    "English",
    "Danish",
    "Spanish",
    "French",
    "German",
    "Chinese",
    "Japanese",
    "Korean",
    "Portuguese",
    "Russian",
    "Arabic",
    "Turkish",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const githubUrlPattern =
      /^https?:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+\/?$/;

    if (githubUrlPattern.test(url.trim())) {
      if (privateRepoConsentRequired && !ackPrivateRepo) {
        setError(
          "Please confirm the private repository consent checkbox, then click Generate again.",
        );
        return;
      }

      if (privateRepoConsentRequired && ackPrivateRepo) {
        onClearPrivateRepoConsent();
      }

      onGenerate(url.trim(), language, ackPrivateRepo);
    } else {
      setError("Please enter a valid GitHub repository URL.");
    }
  };

  const isRateLimited =
    serverErrorCode === "rate_limited" || serverErrorCode === "timeout";

  return (
    <div className="w-full space-y-4">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col border-2 border-paper bg-paper text-ink shadow-[8px_8px_0_0_var(--lime)] md:flex-row md:items-stretch"
      >
        <label className="flex flex-1 items-center gap-3 px-4 md:px-5">
          <Github size={18} className="shrink-0 text-ink/40" />
          <span className="sr-only">GitHub repository URL</span>
          <input
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (
                privateRepoConsentRequired ||
                authRequired ||
                Boolean(serverError)
              ) {
                onClearPrivateRepoConsent();
              }
              if (ackPrivateRepo) {
                setAckPrivateRepo(false);
              }
              if (error) setError(null);
            }}
            placeholder="https://github.com/username/repo"
            aria-label={ariaLabel}
            aria-invalid={Boolean(error)}
            className="w-full bg-transparent py-5 font-mono text-[13px] text-ink placeholder:text-ink/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          />
        </label>

        <div className="flex flex-col border-t-2 border-ink/20 sm:flex-row sm:items-stretch md:border-t-0 md:border-l-2">
          <label className="flex items-center border-b-2 border-ink/20 sm:border-b-0 sm:border-r-2">
            <span className="sr-only">Output language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full appearance-none bg-transparent px-4 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:min-w-[132px]"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang} className="bg-paper text-ink">
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            disabled={isLoading || !url}
            className="press flex items-center justify-center gap-2 bg-ink px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-lime transition-colors hover:text-paper disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isLoading ? (
              <Loader2 className="motion-safe:animate-spin" size={16} />
            ) : (
              "Generate"
            )}
          </button>
        </div>
      </form>

      {privateRepoConsentRequired && (
        <div className="border-2 border-accent bg-accent/10 px-4 py-4 text-[12px]">
          <div className="flex items-start gap-3">
            <ShieldAlert size={16} className="mt-0.5 shrink-0 text-accent" />
            <div className="space-y-3">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                  Private repository confirmation required
                </p>
                <p className="mt-2 leading-relaxed text-paper/70">
                  To generate a README, we need to send this private
                  repository&apos;s metadata and top-level file list to the AI
                  model. Confirm below, then click Generate again.
                </p>
              </div>
              <label
                htmlFor="private-repo-consent"
                className="flex items-start gap-3 leading-relaxed text-paper/70"
              >
                <input
                  id="private-repo-consent"
                  type="checkbox"
                  checked={ackPrivateRepo}
                  onChange={(e) => {
                    setAckPrivateRepo(e.target.checked);
                    if (error) setError(null);
                  }}
                  className="mt-1 h-4 w-4 accent-accent"
                />
                <span>
                  I understand and consent to sending private repository
                  metadata and file names for README generation.
                </span>
              </label>
            </div>
          </div>
        </div>
      )}

      {(error || (serverError && !privateRepoConsentRequired)) && (
        <div
          className={`border-2 px-4 py-3 text-[12px] ${
            isRateLimited ? "border-accent/60" : "border-accent"
          }`}
        >
          {serverError ? (
            <>
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                <AlertCircle size={13} />
                {serverErrorCode === "timeout"
                  ? "Request timed out"
                  : serverErrorCode === "rate_limited"
                    ? "Rate limit reached"
                    : serverErrorCode === "model_error"
                      ? "AI model unavailable"
                      : authRequired
                        ? "GitHub authentication required"
                        : "Generation failed"}
              </div>
              <p className="mt-2 leading-relaxed text-paper/65">
                {serverError}
              </p>
            </>
          ) : (
            <div className="flex items-center gap-2 text-accent">
              <AlertCircle size={13} />
              {error}
            </div>
          )}
          {authRequired && Boolean(serverError) && !error && (
            <div className="mt-3">
              <GitHubLoginButton />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
