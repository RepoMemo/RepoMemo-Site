// The landing page and the docs have real addresses. A link within the site is followed in the page, without
// loading it again; every address also exists as a file of its own (vite.config.ts), so it can be opened directly.
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

function scrollToPlace(hash: string) {
  const place = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (place) place.scrollIntoView({ behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

/** `url`: the address the page was drawn for. The build draws pages where there is no window. */
export function usePath(url: string) {
  const [path, setPath] = useState(url);

  useEffect(() => {
    // Opened at a place on a page: it is only there to scroll to once the page is drawn.
    if (window.location.hash) scrollToPlace(window.location.hash);

    const back = () => flushSync(() => setPath(window.location.pathname));
    const follow = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download") || link.origin !== window.location.origin) return;
      // A file, such as a picture: the browser opens it.
      if (/\.[a-z0-9]+$/i.test(link.pathname)) return;
      if (link.pathname === window.location.pathname) {
        // A place on this page is the browser's to scroll to.
        if (link.hash) return;
        event.preventDefault();
        if (window.location.hash) window.history.pushState(null, "", link.pathname);
        window.scrollTo({ top: 0 });
        return;
      }
      event.preventDefault();
      window.history.pushState(null, "", link.pathname + link.hash);
      flushSync(() => setPath(link.pathname));
      scrollToPlace(link.hash);
      document.querySelector("main")?.focus({ preventScroll: true });
    };
    window.addEventListener("popstate", back);
    document.addEventListener("click", follow);
    return () => {
      window.removeEventListener("popstate", back);
      document.removeEventListener("click", follow);
    };
  }, []);

  return path;
}
