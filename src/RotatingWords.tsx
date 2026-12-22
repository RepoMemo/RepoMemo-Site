// The part of the headline that changes: each phrase rolls up and the next one follows it from below.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// The first one is what a screen reader hears, and what stays with reduced motion.
const WORDS = ["technical knowledge", "git repositories", "design decisions", "runbooks and notes", "documents and PDFs"];

export function RotatingWords() {
  const [{ index, previous }, setStep] = useState({ index: 0, previous: -1 });
  const [width, setWidth] = useState<number>();
  const words = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep(({ index }) => ({ index: (index + 1) % WORDS.length, previous: index })), 2600);
    return () => clearInterval(timer);
  }, []);

  // The line is centred, so the slot takes the width of the phrase in it; also after the font or window changes.
  useLayoutEffect(() => {
    const word = words.current[index]!;
    const observer = new ResizeObserver(() => setWidth(word.offsetWidth));
    observer.observe(word);
    setWidth(word.offsetWidth);
    return () => observer.disconnect();
  }, [index]);

  return (
    <>
      <span className="sr-only">{WORDS[0]},</span>
      <span className="rotator" style={{ width }} aria-hidden="true">
        {WORDS.map((word, i) => (
          <span
            key={word}
            ref={(element) => {
              words.current[i] = element;
            }}
            className={i === index ? "current" : i === previous ? "previous" : undefined}
          >
            {word},
          </span>
        ))}
      </span>
    </>
  );
}
