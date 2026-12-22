// The part of the headline that changes: each phrase rolls up and the next one follows it from below.
import { useEffect, useState } from "react";

// The first one is what a screen reader hears, and what stays with reduced motion.
const WORDS = ["technical knowledge", "git repositories", "design decisions", "runbooks and notes", "documents and PDFs"];

export function RotatingWords() {
  const [{ index, previous }, setStep] = useState({ index: 0, previous: -1 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep(({ index }) => ({ index: (index + 1) % WORDS.length, previous: index })), 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <span className="sr-only">{WORDS[0]},</span>
      <span className="rotator" aria-hidden="true">
        {/* Unseen, it gives the slot the size of the phrase in it, so the line stays centred with no gap. */}
        <span className="sizer">{WORDS[index]},</span>
        {WORDS.map((word, i) => (
          <span key={word} className={i === index ? "word current" : i === previous ? "word previous" : "word"}>
            {word},
          </span>
        ))}
      </span>
    </>
  );
}
