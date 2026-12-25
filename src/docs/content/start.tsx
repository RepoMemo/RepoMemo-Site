// Overview and requirements. From docs/INSTALL.md, docs/DEPLOYMENT.md, docs/QUICK_START.md, docs/POSTGRESQL.md,
// docs/DEVELOPMENT_COMMANDS.md and mindmap/technical/operations.md of RepoMemo.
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
import { doc } from "../../links";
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
            { Icon: Database, title: "Data", text: "SQLite or PostgreSQL, files, key and backups" },
          ]}
        />
        <p>
          RepoMemo is <b>one server process</b> and its data folder. With SQLite the database is a file in that folder, and there is no database server, queue or
          cache to run. With PostgreSQL the database runs beside the server or on a machine of its own, and the files and the key stay with the server. The
          container setup script picks PostgreSQL unless you pass <code className="flag">--sqlite</code>: see <a href="/docs/requirements/#database">which database</a>. A direct
          install serves the web client from the server itself.
        </p>
        <p className="muted">
          Optional beside it: a converter for Office previews, an S3-compatible bucket for the stored files, Prometheus and Grafana for metrics, and AI models on
          your network or at a cloud provider.
        </p>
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
            { Icon: HardDrives, title: "Direct install", text: "A Linux machine with systemd, or a Windows machine. Nothing else, unless you choose PostgreSQL." },
          ]}
        />
        <Note>On Windows, run the container commands in Git Bash or WSL, or use deploy\init.ps1 from PowerShell.</Note>
      </>
    ),
  },
  {
    id: "database",
    title: "The database",
    body: (
      <>
        <Table
          head={["", "SQLite", "PostgreSQL"]}
          rows={[
            ["What it is", "One file in the data folder, nothing to install", "A database server: one in the container stack, or one you run or rent"],
            [
              "Who starts with it",
              "The personal edition, the Windows installer and a direct install",
              <>
                The container setup script, unless you pass <code className="flag">--sqlite</code>
              </>,
            ],
            ["Choose it when", "One machine serves your team", "Many people write at once, your organization already runs PostgreSQL, or you must recover to a chosen minute"],
          ]}
        />
        <p>A container install made before version 0.12.112 stays on SQLite when it is upgraded. A PostgreSQL of your own needs:</p>
        <Checks
          items={[
            "Version 15 or later, with the encoding UTF-8.",
            <>
              The extensions <code>unaccent</code> and <code>pg_trgm</code>. The first start adds them if the role may.
            </>,
            "A role that is not a superuser, and a database that no other RepoMemo server uses.",
            <>
              <code>pg_dump</code> and <code>pg_restore</code> beside the server, of the database's version or later, for backups. The container image has those of
              version 17.
            </>,
            <>
              <code>sslmode=verify-full</code> in the address when it is on another machine.
            </>,
            "A direct connection: no pooler in transaction mode in between.",
          ]}
        />
        <p className="muted">
          To start, on a server or service of your own: version 17, two processors, 4 GB of memory and 20 GB of disk that can grow, in the same region as
          RepoMemo. <code>repomemo-server --check-config</code> names whatever is missing, with its fix. The rest is in{" "}
          <a href={doc("docs/POSTGRESQL.md")}>RepoMemo on PostgreSQL</a>.
        </p>
        <Note warn>PostgreSQL support is new in 0.12 and in preview. It has not been run on a real installation yet.</Note>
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
          "Outbound access to a cloud AI provider, if you add one.",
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
        <p className="muted">
          Stored files can go to an S3-compatible bucket instead (<code>REPOMEMO_BUCKET_URL</code>). That has not been tried on a running server yet.
        </p>
        <Note warn>Keep a SQLite database on a local disk. On NFS, SMB, 9p or sshfs it can be corrupted. Stored files and backups may live elsewhere.</Note>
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
            [
              <code>postgres</code>,
              "The database, PostgreSQL 17",
              <>
                <code>COMPOSE_PROFILES=postgres</code>, set unless you pass <code className="flag">--sqlite</code>
              </>,
            ],
            [<code>repomemo-edge</code>, "TLS and Let's Encrypt in front", "On unless you pass --no-edge"],
            [<code>repomemo-converter</code>, "Office previews, with no network", <code>COMPOSE_PROFILES=previews</code>],
            [<code>prom/prometheus</code>, "Metrics", <code>COMPOSE_PROFILES=monitoring</code>],
            [<code>grafana/grafana</code>, "A dashboard of those metrics", <code>COMPOSE_PROFILES=monitoring</code>],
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
