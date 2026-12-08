"use client";

import { useEffect, useRef } from "react";

/**
 * Two jobs, one scroll listener:
 *  - reveals [data-reveal] elements as they scroll into view
 *  - drives the 3px progress rule at the top of the viewport
 *
 * Plain scroll handler — ten getBoundingClientRect reads are cheaper than a
 * library, and rAF is throttled in background tabs.
 *
 * The reveal state lives in a JS-only attribute (data-revealed) so React
 * re-renders can never undo it, and globals.css only hides elements when
 * scripting is enabled — no-JS visitors always see the content.
 */
export const ScrollReveal = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;

    const sweep = () => {
      const limit = window.innerHeight * 0.94;
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")
        .forEach((node) => {
          const rect = node.getBoundingClientRect();
          if (rect.top < limit && rect.bottom > 0) {
            node.setAttribute("data-revealed", "");
          }
        });

      if (bar) {
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
        bar.style.transform = `scaleX(${Math.min(progress, 100) / 100})`;
      }
    };

    // wait for load so React has hydrated the nodes we touch — writing
    // attributes mid-hydration trips React's mismatch warning in dev
    if (document.readyState === "complete") {
      sweep();
    } else {
      window.addEventListener("load", sweep, { once: true });
    }
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("resize", sweep);

    // sections stream in after mount in dev; re-check when the DOM grows
    const mutations = new MutationObserver(sweep);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("load", sweep);
      window.removeEventListener("scroll", sweep);
      window.removeEventListener("resize", sweep);
      mutations.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-lime"
      />
    </div>
  );
};
