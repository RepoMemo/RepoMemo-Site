// Overview and requirements. From docs/INSTALL.md, docs/DEPLOYMENT.md, docs/QUICK_START.md and
// mindmap/technical/operations.md of RepoMemo.
import {
  Browser,
  Database,
  Desktop,
  Globe,
  HardDrives,
  LinuxLogo,
  ShieldCheck,
  SquaresFour,
  Stack,
  UsersThree,
  WindowsLogo,
} from "@phosphor-icons/react";
import { PAGES } from "../pages";
import { Cards, Checks, Code, Flow, Note, Stats, Table, type Section } from "../blocks";

export const overview: Section[] = [
  {
    id: "choose",
    title: "Pick your install",
    body: (
      <Cards
        items={[
          { Icon: Desktop, title: "Just me, on Windows", text: "The personal edition: app and server together, no account.", href: "/#download" },
          { Icon: Stack, title: "Team server with Docker", text: "Released images, one command to fetch, one to start. The preferred way.", href: "/docs/install/#containers" },
          { Icon: WindowsLogo, title: "Team server on Windows", text: "An installer that runs the server as a service, without Docker.", href: "/docs/install/#windows" },
          { Icon: LinuxLogo, title: "Team server on Linux", text: "An archive under systemd, x64 or arm64, without Docker.", href: "/docs/install/#linux" },
          { Icon: UsersThree, title: "Joining my team", text: "Nothing to install: open your invitation in a browser.", href: "/docs/people/#join" },
        ]}
      />
    ),
  },
  {
    id: "parts",
    title: "How a team server is put together",
    body: (
      <>
        <Flow
          label="A request passes these in turn"
          nodes={[
            { Icon: Browser, title: "People", text: "A browser, or the desktop app" },
            { Icon: ShieldCheck, title: "Front door", text: "HTTPS: the built-in edge or your proxy" },
            { Icon: SquaresFour, title: "Web client", text: "Serves the app and forwards the API" },
            { Icon: HardDrives, title: "Server", text: "The API, background jobs and maintenance" },
            { Icon: Database, title: "Data folder", text: "SQLite database, files, key and backups" },
          ]}
        />
        <p>
          RepoMemo is <b>one process and one folder</b>. There is no separate database server, queue or cache to run. A direct install serves the web client from the
          server itself.
        </p>
        <p className="muted">Optional beside it: a converter for Office previews, Prometheus for metrics, and an AI model server such as Ollama.</p>
      </>
    ),
  },
  {
    id: "guides",
    title: "All guides",
    body: (
      <ul className="links">
        {PAGES.slice(1).map((page) => (
          <li key={page.path}>
            <a href={page.path}>
              <strong>{page.title}</strong>
              <span className="muted">{page.summary}</span>
            </a>
          </li>
        ))}
      </ul>
    ),
  },
];

export const requirements: Section[] = [
  {
    id: "machine",
    title: "The machine",
    body: (
      <>
        <Stats
          items={[
            ["1 GB", "Memory", "for the server, plus up to 1 GB for each document being read at once"],
            ["2", "CPU cores", "serve a team comfortably; indexing and previews use the most"],
            ["80, 443", "Open ports", "one https address people can reach, and nothing else"],
            ["20 GB", "Workspace limit", "by default, and 10 MB for one file; both can be raised"],
          ]}
        />
        <p className="muted">These are starting points, not measured minimums. See <a href="/docs/scaling/#measured">what has been measured</a>.</p>
      </>
    ),
  },
  {
    id: "software",
    title: "Software",
    body: (
      <>
        <Cards
          items={[
            {
              Icon: Stack,
              title: "With containers",
              text: "Docker Engine with Compose v2 on Linux, or Docker Desktop with its Linux engine on Windows and macOS. Plus curl, tar and sh.",
            },
            { Icon: HardDrives, title: "Direct install", text: "A Linux machine with systemd, or a Windows machine. Nothing else." },
          ]}
        />
        <Note>On Windows, run the container commands in Git Bash or WSL, or use deploy\init.ps1 from PowerShell.</Note>
      </>
    ),
  },
  {
    id: "network",
    title: "Network",
    body: (
      <Checks
        items={[
          "A DNS name that points at the host, such as memo.example.com.",
          "Ports 80 and 443 open, so Let's Encrypt can issue the certificate.",
          "Behind your own proxy instead, the web image listens on 127.0.0.1:8080 only.",
          "Outbound access to your mail server, if you send invitations by email.",
        ]}
      />
    ),
  },
  {
    id: "memory",
    title: "Memory and disk, piece by piece",
    body: (
      <>
        <Table
          head={["Memory for", "Allow"]}
          rows={[
            ["The server", "1 GB"],
            ["Each document being read at once", <>1,024 MB (<code>REPOMEMO_DOCUMENT_MEMORY_MB</code>)</>],
            ["The web image, and the TLS edge", "64 MB each"],
            ["The converter, while it makes an Office preview", "1 GB"],
          ]}
        />
        <p>
          Plan disk as <b>stored files + database</b> (roughly a tenth of the text) <b>+ cached previews + each backup's new files</b>. Keep the free-disk floor
          (<code>REPOMEMO_DISK_FLOOR_MB</code>, 1,024 by default) above the size of one backup.
        </p>
        <Note warn>Keep the database on a local disk. On NFS, SMB, 9p or sshfs it can be corrupted. Stored files and backups may live elsewhere.</Note>
      </>
    ),
  },
  {
    id: "images",
    title: "What runs, with containers",
    body: (
      <>
        <Table
          head={["Image", "Runs", "When"]}
          rows={[
            [<code>repomemo-server</code>, "The API and the background jobs", "Always"],
            [<code>repomemo-web</code>, "The web client", "Always"],
            [<code>repomemo-edge</code>, "TLS and Let's Encrypt in front", "On unless you pass --no-edge"],
            [<code>repomemo-converter</code>, "Office previews, with no network", <code>COMPOSE_PROFILES=previews</code>],
            [<code>prom/prometheus</code>, "Metrics", <code>COMPOSE_PROFILES=monitoring</code>],
          ]}
        />
        <p className="muted">You can check which commit and workflow built an image before you run it:</p>
        <Code label="Verify an image (GitHub CLI)">{"gh attestation verify oci://ghcr.io/<owner>/repomemo-server:X.Y.Z --repo <owner>/repomemo"}</Code>
      </>
    ),
  },
  {
    id: "people",
    title: "For the people using it",
    body: (
      <Cards
        items={[
          { Icon: Globe, title: "A browser", text: "That is all anyone needs." },
          {
            Icon: Desktop,
            title: "The desktop app, optional",
            text: "It must be of the same release line as the server: the same minor version before 1.0, the same major from 1.0.",
          },
        ]}
      />
    ),
  },
];
