import "@fontsource/fjalla-one/latin-400.css";
import "@fontsource-variable/plus-jakarta-sans";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";
import "./landing.css";

// Light unless the visitor chose dark here before.
if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
