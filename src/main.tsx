import "@fontsource/fjalla-one/latin-400.css";
import "@fontsource-variable/plus-jakarta-sans";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";
import "./landing.css";
import "./docs/docs.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App url={window.location.pathname} />
  </StrictMode>
);
// A built page arrives drawn (scripts/prerender.mjs) and is taken over; the dev server's page arrives empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// The loader from index.html stays until the mark is whole (64% of its 3.2 seconds), so it is seen on a fast
// connection too. A slower page drops it as soon as this runs, and with reduced motion it goes at once.
const loader = document.getElementById("loader")!;
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
setTimeout(
  () => {
    loader.classList.add("done");
    setTimeout(() => loader.remove(), 300);
  },
  still ? 0 : Math.max(0, 2200 - performance.now()),
);
