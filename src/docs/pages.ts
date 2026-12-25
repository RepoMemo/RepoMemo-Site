// The documentation pages: address, name, place in the sidebar and the file of the main repository each is
// written from. Plain data, so vite.config.ts and the tests can read it too.
export type Page = {
  path: string;
  title: string;
  group: string;
  summary: string;
  source: string;
  /** The name and description search results show. */
  metaTitle: string;
  description: string;
  /** The day the page's content last changed, for the sitemap. */
  updated: string;
};

export const PAGES: Page[] = [
  {
    path: "/docs/",
    metaTitle: "RepoMemo documentation: install, run and scale it",
    description: "Guides to RepoMemo: the personal edition on your own computer, or a team server with Docker, the Windows installer or a direct Linux install.",
    updated: "2026-12-25",
    title: "Documentation",
    group: "Start",
    summary: "Run RepoMemo on your own computer, or on a server your team shares.",
    source: "docs/INSTALL.md",
  },
  {
    path: "/docs/requirements/",
    metaTitle: "Server requirements · RepoMemo docs",
    description: "What a RepoMemo team server needs: memory, CPU, disk, SQLite or PostgreSQL, open ports, Docker or a direct install, and images.",
    updated: "2026-12-25",
    title: "Requirements",
    group: "Start",
    summary: "What a team server needs: machine, software, database, network and disk.",
    source: "docs/DEPLOYMENT.md",
  },
  {
    path: "/docs/install/",
    metaTitle: "Install a team server: Docker, Windows, Linux · RepoMemo",
    description: "Step by step: install a RepoMemo team server with containers, the Windows installer or a Linux archive, then finish the first sign-in.",
    updated: "2026-12-25",
    title: "Install for a team",
    group: "Team server",
    summary: "Containers, the Windows installer or a direct install on Linux, then the first sign-in.",
    source: "docs/QUICK_START.md",
  },
  {
    path: "/docs/load-balancing/",
    metaTitle: "HTTPS, reverse proxy and load balancing · RepoMemo",
    description: "Put RepoMemo behind HTTPS: the built-in edge, nginx, Caddy, Traefik or your load balancer, with health checks and the settings it needs.",
    updated: "2026-12-25",
    title: "HTTPS and load balancing",
    group: "Team server",
    summary: "Put a front door before the server: the built-in one, your reverse proxy or your load balancer.",
    source: "docs/FRONT_DOORS.md",
  },
  {
    path: "/docs/scaling/",
    metaTitle: "Scaling, sizing and limits · RepoMemo docs",
    description: "How to scale a RepoMemo server: processors, memory, disk, database, limits and defaults, measured search times and plans.",
    updated: "2026-12-25",
    title: "Scaling and sizing",
    group: "Team server",
    summary: "What one server can be given, what limits it, and what has been measured.",
    source: "mindmap/technical/operations.md",
  },
  {
    path: "/docs/how-to/",
    metaTitle: "Backup, restore, upgrade and monitoring · RepoMemo",
    description: "Run a RepoMemo server: health checks, logs, backups, restores, upgrades, a move to PostgreSQL, secrets and alerts.",
    updated: "2026-12-25",
    title: "How to run it",
    group: "Run it",
    summary: "Health, logs, backups, restores, upgrades, PostgreSQL and secrets.",
    source: "docs/RUNBOOK.md",
  },
  {
    path: "/docs/people/",
    metaTitle: "Users, roles and invitations · RepoMemo docs",
    description: "Who does what in RepoMemo: system administrators, workspace roles, invitations, joining a team, two-step sign-in and offboarding.",
    updated: "2026-12-25",
    title: "People and access",
    group: "Run it",
    summary: "Accounts, roles, invitations, joining and leaving.",
    source: "docs/ADMIN_GUIDE.md",
  },
  {
    path: "/docs/troubleshooting/",
    metaTitle: "Troubleshooting server errors · RepoMemo docs",
    description: "Fix a RepoMemo server that will not start or misbehaves, listed by the message it shows, with the cause and what to do.",
    updated: "2026-12-25",
    title: "Troubleshooting",
    group: "Run it",
    summary: "What the server says when something is wrong, and what to do.",
    source: "docs/TROUBLESHOOTING.md",
  },
];

export const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
export const pageAt = (path: string) => PAGES.find((page) => page.path === withSlash(path));
