// The documentation pages: address, name, place in the sidebar and the file of the main repository each is
// written from. Plain data, so vite.config.ts and the tests can read it too.
export type Page = { path: string; title: string; group: string; summary: string; source: string };

export const PAGES: Page[] = [
  {
    path: "/docs/",
    title: "Documentation",
    group: "Start",
    summary: "Run RepoMemo on your own computer, or on a server your team shares.",
    source: "docs/INSTALL.md",
  },
  {
    path: "/docs/requirements/",
    title: "Requirements",
    group: "Start",
    summary: "What a team server needs: machine, software, network and disk.",
    source: "docs/DEPLOYMENT.md",
  },
  {
    path: "/docs/install/",
    title: "Install for a team",
    group: "Team server",
    summary: "Containers, the Windows installer or a direct install on Linux, then the first sign-in.",
    source: "docs/QUICK_START.md",
  },
  {
    path: "/docs/load-balancing/",
    title: "HTTPS and load balancing",
    group: "Team server",
    summary: "Put a front door before the server: the built-in one, your reverse proxy or your load balancer.",
    source: "docs/FRONT_DOORS.md",
  },
  {
    path: "/docs/scaling/",
    title: "Scaling and sizing",
    group: "Team server",
    summary: "What one server can be given, what limits it, and what has been measured.",
    source: "mindmap/technical/operations.md",
  },
  {
    path: "/docs/how-to/",
    title: "How to run it",
    group: "Run it",
    summary: "Health, logs, backups, restores, upgrades and secrets.",
    source: "docs/RUNBOOK.md",
  },
  {
    path: "/docs/people/",
    title: "People and access",
    group: "Run it",
    summary: "Accounts, roles, invitations, joining and leaving.",
    source: "docs/ADMIN_GUIDE.md",
  },
  {
    path: "/docs/troubleshooting/",
    title: "Troubleshooting",
    group: "Run it",
    summary: "What the server says when something is wrong, and what to do.",
    source: "docs/TROUBLESHOOTING.md",
  },
];

export const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
export const pageAt = (path: string) => PAGES.find((page) => page.path === withSlash(path));
