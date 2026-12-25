// Writes every address as a file of its own, with its content and head tags already in it, and the sitemap.
// GitHub Pages serves files only, and most crawlers of AI engines run no script. Runs after both builds.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { FAQ, headOf, markdownOf, render, ROUTES, SITE } from "../.ssr/server.js";
import { toMarkdown } from "./markdown.mjs";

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

const texts = ROUTES.map((route) => {
  const { path, description } = route;
  const folder = new URL(`.${path}`, dist);
  mkdirSync(folder, { recursive: true });
  const html = page(path);
  writeFileSync(new URL("index.html", folder), html);
  // The same content as Markdown, and where it came from.
  const text = toMarkdown(html, SITE + path);
  writeFileSync(new URL(`.${markdownOf(path)}`, dist), `${text}\nSource: ${SITE}${path}\n`);
  const name = text.match(/^# (.+)$/m)?.[1];
  if (!name) throw new Error(`${path} has no heading in its Markdown`);
  return { path, description, name: path === "/" ? "Home: download and features" : name, text };
});
writeFileSync(new URL("404.html", dist), page(null));

const urls = ROUTES.map(({ path, updated }) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${updated}</lastmod>\n  </url>`);
writeFileSync(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
// llms.txt (llmstxt.org): what the site is, then every page as Markdown.
const link = ({ path, name, description }) => `- [${name}](${SITE}${markdownOf(path)}): ${description}`;
const [summary, facts] = [FAQ[0][1], FAQ.slice(1).map(([question, answer]) => `- ${question} ${answer}`)];
writeFileSync(
  new URL("llms.txt", dist),
  `# RepoMemo

> ${summary}

## Facts

${facts.join("\n")}

## Pages

${texts.filter(({ path }) => !path.startsWith("/docs/")).map(link).join("\n")}

## Documentation

${texts.filter(({ path }) => path.startsWith("/docs/")).map(link).join("\n")}

## Source

- [RepoMemo on GitHub](https://github.com/winksen/RepoMemo): source code, license, issues and the guides these pages are written from

## Optional

- [Everything in one file](${SITE}/llms-full.txt): all the pages above as Markdown
`,
);
writeFileSync(new URL("llms-full.txt", dist), texts.map(({ path, text }) => `<!-- ${SITE}${path} -->\n\n${text}`).join("\n---\n\n"));
console.log(`${ROUTES.length} pages pre-rendered, with their Markdown, llms.txt and llms-full.txt`);
