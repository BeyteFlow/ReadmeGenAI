"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Github, Star } from "lucide-react";
import { Button } from "../ui/Button";
import GitHubLoginButton from "../GitHubLoginButton";

export const Navbar = ({
  links,
}: {
  links: { name: string; href: string }[];
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b-2 transition-colors duration-200 ${
        scrolled
          ? "border-paper/20 bg-ink/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6">
        <Link
          href="/"
          aria-label="ReadmeGenAI home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center border-2 border-paper bg-lime text-ink shadow-[3px_3px_0_0_var(--paper)] transition-transform duration-150 group-hover:-translate-y-0.5">
            <span className="font-mono text-sm font-bold leading-none">R</span>
          </span>
          <span className="font-mono text-[13px] font-bold tracking-tight">
            readme<span className="text-accent">gen</span>
            <span className="text-paper/40">.ai</span>
          </span>
        </Link>

        <div className="ml-4 hidden items-center md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="label border-2 border-transparent px-3 py-2 text-paper/50 transition-colors hover:border-paper/25 hover:text-paper"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <a
            href="https://github.com/BeyteFlow/ReadmeGenAI"
            target="_blank"
            rel="noopener noreferrer"
            className="press hidden items-center gap-1.5 border-2 border-paper/35 px-3 py-2 text-paper/70 hover:border-paper hover:text-paper lg:flex"
          >
            <Star size={12} />
            <span className="label">Star</span>
          </a>

          <GitHubLoginButton compact />

          <Button
            variant="ghost"
            className="border-paper/35 p-2 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t-2 border-paper/20 bg-ink px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="label border-b-2 border-paper/10 py-4 text-paper/60 transition-colors hover:text-paper"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <GitHubLoginButton onBeforeSignIn={() => setIsMenuOpen(false)} />
            <Button asChild className="w-full">
              <a
                href="https://github.com/BeyteFlow/ReadmeGenAI"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={14} /> Star the repo
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
