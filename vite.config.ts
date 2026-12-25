import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The site is served at the root of repomemo.com, so addresses start at "/". The pages are written into files
// after the build, by scripts/prerender.mjs.
export default defineConfig({ plugins: [react()] });
