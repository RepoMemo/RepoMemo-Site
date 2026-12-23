import { useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState("Copy");
  const copy = () => {
    navigator.clipboard
      .writeText(value)
      .then(() => setState("Copied"), () => setState("Copy failed"))
      .finally(() => setTimeout(() => setState("Copy"), 2000));
  };
  return (
    <button type="button" className="button small" onClick={copy} aria-label={`Copy ${label}`}>
      <span aria-live="polite">{state}</span>
    </button>
  );
}
