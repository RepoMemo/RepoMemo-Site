// What each address tells search engines and link previews: its name, description, address and structured data.
// The build writes it into each page's own file (scripts/prerender.mjs).
import { PAGES, pageAt } from "./docs/pages";
import { repo } from "./links";

export const SITE = "https://repomemo.com";

export const HOME = {
  path: "/",
  title: "RepoMemo: private search for your code, docs and notes",
  description: "RepoMemo keeps your repositories, documents and notes searchable on your own computer, with the source behind every answer. Open source, no account.",
  updated: "2026-12-25",
};

const NOT_FOUND = { title: "Page not found · RepoMemo", description: "There is no page at this address." };

/** Every address that exists, for the build and the sitemap. */
export const ROUTES = [HOME, ...PAGES];

export const titleOf = (path: string) => (path === "/" || path === "/index.html" ? HOME.title : (pageAt(path)?.metaTitle ?? NOT_FOUND.title));

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

function structured(path: string) {
  const page = pageAt(path);
  const { title, description, updated } = page ? { ...page, title: page.metaTitle } : HOME;
  const url = SITE + path;
  const organization = { "@id": `${SITE}/#organization` };
  const website = { "@id": `${SITE}/#website` };
  const graph: object[] = [
    {
      "@type": "Organization",
      ...organization,
      name: "RepoMemo",
      url: `${SITE}/`,
      logo: `${SITE}/icon-512.png`,
      sameAs: ["https://github.com/RepoMemo", `https://github.com/${repo}`],
    },
    { "@type": "WebSite", ...website, url: `${SITE}/`, name: "RepoMemo", description: HOME.description, inLanguage: "en", publisher: organization },
    { "@type": "WebPage", "@id": url, url, name: title, description, dateModified: updated, inLanguage: "en", isPartOf: website },
  ];
  if (page) {
    const trail = [["Home", "/"], ["Documentation", "/docs/"], ...(path === "/docs/" ? [] : [[page.title, path]])];
    graph.push(
      {
        "@type": "TechArticle",
        headline: page.title,
        description,
        dateModified: updated,
        inLanguage: "en",
        mainEntityOfPage: { "@id": url },
        author: organization,
        publisher: organization,
        image: `${SITE}/og.png`,
      },
      { "@type": "BreadcrumbList", itemListElement: trail.map(([name, to], index) => ({ "@type": "ListItem", position: index + 1, name, item: SITE + to })) },
    );
  }
  // "<" is written as its code, so no text in the data can end the script.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

/** The tags between <!--seo--> and <!--/seo--> in index.html. `null`: the page for addresses that do not exist. */
export function headOf(path: string | null) {
  if (path === null) {
    return [`<title>${NOT_FOUND.title}</title>`, `<meta name="description" content="${NOT_FOUND.description}" />`, `<meta name="robots" content="noindex" />`].join("\n    ");
  }
  const title = escape(titleOf(path));
  const description = escape(pageAt(path)?.description ?? HOME.description);
  const url = SITE + path;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${path === "/" ? "website" : "article"}" />`,
    `<meta property="og:site_name" content="RepoMemo" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="RepoMemo: search your repositories, documents and notes on your own computer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${structured(path)}</script>`,
  ].join("\n    ");
}
