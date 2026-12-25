// What each address tells search engines and link previews: its name, description, address and structured data.
// The build writes it into each page's own file (scripts/prerender.mjs).
import { PAGES, pageAt, withSlash, type Page } from "./docs/pages";
import { FAQ } from "./faq";
import { repo } from "./links";
import releaseData from "./release.json";

export const SITE = "https://repomemo.com";

const release = releaseData.release as { version: string } | null;

export const HOME = {
  path: "/",
  title: "RepoMemo: private search for your code, docs and notes",
  description: "RepoMemo keeps your repositories, documents and notes searchable on your own computer, with the source behind every answer. Open source, no account.",
  updated: "2026-12-25",
};

export const ABOUT = {
  path: "/about/",
  title: "About RepoMemo: what it is and where your data stays",
  description: "Answers about RepoMemo: an open-source, self-hosted workspace for technical knowledge, what works without AI, privacy, platforms and license.",
  updated: "2026-12-25",
};

const NOT_FOUND = { title: "Page not found · RepoMemo", description: "There is no page at this address." };

/** Every address that exists, for the build and the sitemap. */
export const ROUTES = [HOME, ABOUT, ...PAGES];

const routeAt = (path: string) => (path === "/index.html" ? HOME : withSlash(path) === ABOUT.path ? ABOUT : (pageAt(path) ?? (path === "/" ? HOME : undefined)));
const nameOf = (route: typeof HOME | Page) => ("metaTitle" in route ? route.metaTitle : route.title);

export function titleOf(path: string) {
  const route = routeAt(path);
  return route ? nameOf(route) : NOT_FOUND.title;
}

/** Where the page's text is served as Markdown (scripts/prerender.mjs). */
export const markdownOf = (path: string) => `${path}index.md`;

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

function structured(path: string) {
  const page = pageAt(path);
  const route = routeAt(path) ?? HOME;
  const { description, updated } = route;
  const title = nameOf(route);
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
      contactPoint: { "@type": "ContactPoint", contactType: "technical support", url: `https://github.com/${repo}/issues` },
    },
    { "@type": "WebSite", ...website, url: `${SITE}/`, name: "RepoMemo", description: HOME.description, inLanguage: "en", publisher: organization },
    { "@type": path === ABOUT.path ? "AboutPage" : "WebPage", "@id": url, url, name: title, description, dateModified: updated, inLanguage: "en", isPartOf: website },
  ];
  if (path === "/") {
    graph.push(
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}/#software`,
        name: "RepoMemo",
        description: HOME.description,
        url: `${SITE}/`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Windows, Linux",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        license: `https://github.com/${repo}/blob/main/LICENSE`,
        isAccessibleForFree: true,
        featureList: [
          "Search by keyword and by meaning",
          "Cited answers from your own evidence, with an optional AI model",
          "Notes, files, Office documents, PDFs, emails, images and git repositories",
          "Memory cards linked to their evidence",
          "Workspaces with roles for a team",
          "Self-hosted, with no telemetry",
        ],
        ...(release ? { softwareVersion: release.version } : {}),
        publisher: organization,
      },
      { "@type": "SoftwareSourceCode", name: "RepoMemo", codeRepository: `https://github.com/${repo}`, programmingLanguage: ["Rust", "TypeScript"], license: `https://github.com/${repo}/blob/main/LICENSE`, targetProduct: { "@id": `${SITE}/#software` } },
    );
  }
  if (path === ABOUT.path) {
    graph.push({ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) });
  }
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
  const description = escape((routeAt(path) ?? HOME).description);
  const url = SITE + path;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" type="text/markdown" href="${markdownOf(path)}" />`,
    `<meta property="og:type" content="${pageAt(path) ? "article" : "website"}" />`,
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
