// Content eases in the first time it is scrolled to. The hook marks what is waiting and then what has been
// seen; landing.css does the fading, and does nothing with reduced motion or in print.
import { useEffect, useLayoutEffect } from "react";

const CONTENT = "main :is(.showcase, .sources, .section-title, .section-lead, .steps > li, .os, .pair, .tile, .team, .docs-page > section, .about > section)";
// Cards beside each other follow one another.
const CARDS = ".steps > li, .os, .tile";

// The build draws the pages where there is no window, and React warns about a layout effect there.
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** `path`: another page has other content to watch. */
export function useReveal(path: string) {
  useBeforePaint(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-reveal", "shown");
          seen.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const element of document.querySelectorAll<HTMLElement>(CONTENT)) {
      if (element.dataset.reveal === "shown") continue;
      if (element.matches(CARDS)) {
        const place = Array.from(element.parentElement!.children).indexOf(element);
        element.style.setProperty("--delay", `${place * 110}ms`);
      }
      element.dataset.reveal = "waiting";
      seen.observe(element);
    }
    return () => seen.disconnect();
  }, [path]);
}
