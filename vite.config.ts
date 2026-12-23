import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { PAGES } from "./src/docs/pages";

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/** The page's own name, description and address in a copy of index.html. */
function named(html: string, title: string, description: string, path: string) {
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<link rel="canonical" href="https:\/\/repomemo\.com)\/"/, `$1${path}"`);
}

// GitHub Pages serves files only, so every documentation page is written as a file of its own, and 404.html
// draws "Page not found" for any other address.
function pagesAsFiles(): Plugin {
  return {
    name: "pages-as-files",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const index = bundle["index.html"];
        if (!index || index.type !== "asset") throw new Error("index.html is not in the build");
        const html = String(index.source);
        for (const page of PAGES) {
          const source = named(html, `${page.title} · RepoMemo docs`, page.summary, page.path);
          this.emitFile({ type: "asset", fileName: `${page.path.slice(1)}index.html`, source });
        }
        this.emitFile({ type: "asset", fileName: "404.html", source: named(html, "Page not found · RepoMemo", "There is no page at this address.", "/") });
      },
    },
  };
}

// The site is served at the root of repomemo.com, so addresses start at "/".
export default defineConfig({ plugins: [react(), pagesAsFiles()] });
