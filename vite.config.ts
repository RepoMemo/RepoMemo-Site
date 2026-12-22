import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Relative paths, so the page works on repomemo.com and on the github.io address before the domain is set.
export default defineConfig({ base: "./", plugins: [react()] });
