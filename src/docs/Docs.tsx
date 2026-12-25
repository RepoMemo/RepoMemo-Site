// A documentation page: the sidebar, the page's sections and, where there is room, what is on it.
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import { doc } from "../links";
import type { Section } from "./blocks";
import { howTo, people, troubleshooting } from "./content/run";
import { install, loadBalancing, scaling } from "./content/server";
import { overview, requirements } from "./content/start";
import { PAGES, type Page } from "./pages";

const CONTENT: Record<string, Section[]> = {
  "/docs/": overview,
  "/docs/requirements/": requirements,
  "/docs/install/": install,
  "/docs/load-balancing/": loadBalancing,
  "/docs/scaling/": scaling,
  "/docs/how-to/": howTo,
  "/docs/people/": people,
  "/docs/troubleshooting/": troubleshooting,
};

const GROUPS = [...new Set(PAGES.map((page) => page.group))];

export function Docs({ page }: { page: Page }) {
  const sections = CONTENT[page.path];
  const at = PAGES.indexOf(page);
  const previous = PAGES[at - 1];
  const next = PAGES[at + 1];

  // Where the pages are a row to swipe, the open one is brought into it. Only the row moves, not the window.
  const side = useRef<HTMLElement>(null);
  useEffect(() => {
    const row = side.current;
    const current = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && current) row.scrollLeft = current.offsetLeft - row.offsetLeft - (row.clientWidth - current.offsetWidth) / 2;
  }, [page]);

  return (
    <div className="docs">
      <nav className="docs-side" aria-label="Documentation" ref={side}>
        {GROUPS.map((group) => (
          <div key={group}>
            <p>{group}</p>
            {PAGES.filter((other) => other.group === group).map((other) => (
              <a key={other.path} href={other.path} aria-current={other === page ? "page" : undefined}>
                {other.path === "/docs/" ? "Overview" : other.title}
              </a>
            ))}
          </div>
        ))}
      </nav>
      {/* A new page starts afresh: chosen tabs and opened rows are not carried over. */}
      <article className="docs-page" key={page.path}>
        <div className="docs-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            {page.path === "/docs/" ? <span>Docs</span> : <a href="/docs/">Docs</a>}
            <span aria-hidden="true">/</span>
            <span>{page.group}</span>
          </nav>
          <h1>{page.title}</h1>
          <p className="lead muted">{page.summary}</p>
        </div>
        {sections.map(({ id, title, body }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            {body}
          </section>
        ))}
        <p className="docs-source muted">
          Updated <time dateTime={page.updated}>{new Date(page.updated).toLocaleDateString("en", { dateStyle: "long", timeZone: "UTC" })}</time>. Written from{" "}
          <a href={doc(page.source)}>{page.source}</a> and the guides it links, as of RepoMemo 0.13.90.
        </p>
        <div className="docs-pager">
          {previous && (
            <a href={previous.path}>
              <ArrowLeft size={16} aria-hidden />
              <span>{previous.title}</span>
            </a>
          )}
          {next && (
            <a className="next" href={next.path}>
              <span>{next.title}</span>
              <ArrowRight size={16} aria-hidden />
            </a>
          )}
        </div>
      </article>
      <nav className="docs-toc" aria-label="On this page">
        <p>On this page</p>
        {sections.map(({ id, title }) => (
          <a key={id} href={`#${id}`}>
            {title}
          </a>
        ))}
      </nav>
    </div>
  );
}
