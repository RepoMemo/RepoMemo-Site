// Depth while scrolling. data-parallax="0.25" holds something back by a quarter of the distance scrolled;
// data-drift="0.05" moves it by where its parent is in the window, so it sits in place at the middle.
// Nothing moves with reduced motion.
import { useEffect } from "react";

const DRIFT_LIMIT = 24;

export function useParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const move = () => {
      frame = 0;
      for (const element of document.querySelectorAll<HTMLElement | SVGElement>("[data-parallax], [data-drift]")) {
        const { parallax, drift } = element.dataset;
        let offset = window.scrollY * Number(parallax ?? 0);
        if (drift) {
          // The parent is measured, not the element, which has already been moved.
          const box = element.parentElement!.getBoundingClientRect();
          const fromMiddle = box.top + box.height / 2 - window.innerHeight / 2;
          offset = Math.max(-DRIFT_LIMIT, Math.min(DRIFT_LIMIT, fromMiddle * Number(drift)));
        }
        element.style.translate = `0 ${offset.toFixed(1)}px`;
      }
    };
    const request = () => {
      frame ||= requestAnimationFrame(move);
    };
    move();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);
}
