// Writes every address as a file of its own, with its content and head tags already in it, and the sitemap.
// GitHub Pages serves files only, and most crawlers of AI engines run no script. Runs after both builds.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { headOf, render, ROUTES, SITE } from "../.ssr/server.js";

const dist = new URL("../dist/", import.meta.url);
const template = readFileSync(new URL("index.html", dist), "utf8");

// The two fonts the first screen is drawn with are asked for at once, not after the style sheet.
const preload = readdirSync(new URL("assets/", dist))
  .filter((name) => /^(plus-jakarta-sans-latin-wght|fjalla-one-latin-400)-normal-.*\.woff2$/.test(name))
  .map((name) => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`);
if (preload.length !== 2) throw new Error("the fonts to preload are not in the build");

function fill(html, marker, content) {
  if (!marker.test(html)) throw new Error(`index.html has no ${marker}`);
  return html.replace(marker, () => content);
}

function page(path) {
  const body = render(path ?? "/404");
  const headings = body.match(/<h1[ >]/g)?.length ?? 0;
  if (headings !== 1) throw new Error(`${path ?? "404"} has ${headings} h1 headings`);
  const head = [headOf(path), ...preload].join("\n    ");
  return fill(fill(template, /<!--seo-->[\s\S]*?<!--\/seo-->/, head), /<!--app-->/, body);
}

for (const { path } of ROUTES) {
  const folder = new URL(`.${path}`, dist);
  mkdirSync(folder, { recursive: true });
  writeFileSync(new URL("index.html", folder), page(path));
}
writeFileSync(new URL("404.html", dist), page(null));

const urls = ROUTES.map(({ path, updated }) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${updated}</lastmod>\n  </url>`);
writeFileSync(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
console.log(`${ROUTES.length} pages pre-rendered`);
