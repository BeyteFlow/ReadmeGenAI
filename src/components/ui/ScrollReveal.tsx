"use client";

import { useEffect } from "react";

/**
 * Reveals [data-reveal] elements as they scroll into view. Plain scroll
 * handler — ten getBoundingClientRect reads are cheaper than a library, and
 * rAF is throttled in background tabs.
 *
 * The reveal state lives in a JS-only attribute (data-revealed) so React
 * re-renders can never undo it, and globals.css only hides elements when
 * scripting is enabled — no-JS visitors always see the content.
 */
export const ScrollReveal = () => {
  useEffect(() => {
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

  return null;
};
