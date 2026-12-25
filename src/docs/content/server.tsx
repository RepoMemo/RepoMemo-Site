// Install, the front door and scaling. From docs/QUICK_START.md, docs/DEPLOYMENT.md, docs/FRONT_DOORS.md,
// deploy/proxies, deploy/direct, docs/POSTGRESQL.md, mindmap/technical/operations.md,
// mindmap/technical/performance.md and mindmap/RELEASES_0.15.md of RepoMemo. Nothing here is more than those say.
import { Browser, Cpu, HardDrive, HardDrives, Memory, Plugs, ShieldCheck, TreeStructure } from "@phosphor-icons/react";
import { doc } from "../../links";
import { Cards, Checks, Code, Flow, Note, Table, Tabs, Timeline, type Section } from "../blocks";

// shortcut: said by hand, as src/release.json is about the personal edition's files only; remove it once the
// commands below fetch a release.
const unreleased = <Note warn>No release these commands can download is published yet. They work once one is.</Note>;

export const install: Section[] = [
  {
    id: "choose",
    title: "Choose containers or a direct install",
    body: (
      <>
        {unreleased}
        <Table
          head={["", "Containers (preferred)", "Direct install"]}
          rows={[
            ["You need", "Docker with Compose v2, curl, tar", "A Linux (systemd) or Windows machine"],
            ["You get", "Server, web client, optional TLS and Office previews, each in its own locked-down container", "The server as a service that serves the web client, behind a front door you choose"],
            [
              "Database",
              <>
                PostgreSQL in the stack, or one SQLite file with <code className="flag">--sqlite</code>
              </>,
              "SQLite, or a PostgreSQL that is there already",
            ],
            ["Upgrade", <code>deploy/upgrade.sh --version X.Y.Z</code>, "The new archive's installer; the old release stays"],
            ["Choose it when", "You already run containers, or want the least to maintain", "You cannot run containers, or want your own service manager"],
          ]}
        />
        <p className="muted">
          Both run the same server and keep the same data. A direct install on SQLite can move to containers later by restoring a backup into a stack made with{" "}
          <code className="flag">--sqlite</code>.
        </p>
      </>
    ),
  },
  {
    id: "containers",
    title: "With containers",
    body: (
      <>
        <Timeline
          items={[
            {
              title: "Fetch the release",
              body: (
                <>
                  <p>The script checks the archive against its checksums before it unpacks, and starts nothing.</p>
                  <Code label="Fetch">{"curl -fsSL https://github.com/repomemo/repomemo/releases/latest/download/quickstart.sh |\n  sh -s -- --dir repomemo\ncd repomemo"}</Code>
                </>
              ),
            },
            {
              title: "Make the settings",
              body: (
                <>
                  <p>
                    This writes <code>.env</code> with strong secrets and sets up a PostgreSQL beside the server. Keep a copy of{" "}
                    <code>REPOMEMO_SECRET_KEY</code> somewhere safe. To keep the database in one SQLite file instead, add <code className="flag">--sqlite</code> (
                    <code className="flag">-Sqlite</code> with <code>deploy\init.ps1</code>).
                  </p>
                  <Tabs
                    label="How the server is reached"
                    tabs={[
                      ["Public name", <Code key="public" label="With the built-in HTTPS">{"sh deploy/init.sh --host memo.example.com"}</Code>],
                      ["Own proxy", <Code key="proxy" label="Behind your proxy">{"sh deploy/init.sh --no-edge"}</Code>],
                    ]}
                  />
                </>
              ),
            },
            { title: "Start it", body: <Code label="Start">{"docker compose pull && docker compose up -d --wait"}</Code> },
            {
              title: "Read the setup code",
              body: (
                <>
                  <Code label="Setup code">{"docker compose logs server"}</Code>
                  <p>
                    Then open <code>https://memo.example.com</code>, or <code>http://127.0.0.1:8080</code> without the edge.
                  </p>
                </>
              ),
            },
          ]}
        />
        <Note>
          Tried so far: locally built images on one Windows host. Pulling released images, the Let's Encrypt edge, upgrades and Office previews have not been run
          against a published release. PostgreSQL support is in preview and has not been run on a real installation yet:{" "}
          <a href="/docs/requirements/#database">which database</a>.
        </Note>
      </>
    ),
  },
  {
    id: "windows",
    title: "Windows installer",
    body: (
      <>
        <p>
          Run <code>repomemo-server-&lt;version&gt;-windows-x64.msi</code> as an administrator, or silently:
        </p>
        <Code label="Silent install (PowerShell)">{"msiexec /i repomemo-server-<version>-windows-x64.msi /qn PORT=3020"}</Code>
        <Checks
          items={[
            <>Installs to <code>C:\Program Files\RepoMemo\server</code>, with data and new secrets in <code>C:\ProgramData\RepoMemo</code>.</>,
            "Registers and starts the service RepoMemo and adds a firewall rule for the port.",
            <>
              Keeps the database in SQLite. For a PostgreSQL that is there already, write its address as an administrator in{" "}
              <code>C:\ProgramData\RepoMemo\database-url.txt</code> before the first install, and leave the file there.
            </>,
            "Its last page opens the setup page and shows the setup code.",
            "A newer installer upgrades in place. Removing it leaves the data.",
          ]}
        />
        <Note>
          The server answers this machine only until you put a <a href="/docs/load-balancing/">front door</a> before it.
        </Note>
      </>
    ),
  },
  {
    id: "linux",
    title: "Direct install on Linux",
    body: (
      <Timeline
        items={[
          {
            title: "Download and check",
            body: (
              <>
                <p>
                  Take <code>repomemo-server-&lt;version&gt;-linux-x64.tar.gz</code> (or <code>arm64</code>) and <code>SHA256SUMS</code> from the release.
                </p>
                <Code label="Check the archive">{"sha256sum --check --ignore-missing SHA256SUMS"}</Code>
              </>
            ),
          },
          {
            title: "Unpack and install",
            body: (
              <>
                <p>The installer makes the user, the folders and the settings file once, and is safe to run again.</p>
                <Code label="Install">{"sudo sh service/install.sh --generate-secrets --start"}</Code>
                <p>
                  For a PostgreSQL that is there already, add <code>--database-url-file FILE</code>: a file whose only line is its address.
                </p>
              </>
            ),
          },
          {
            title: "Add a front door",
            body: (
              <p>
                Caddy, nginx, or the server alone on a trusted network: <a href="/docs/load-balancing/">HTTPS and load balancing</a>.
              </p>
            ),
          },
        ]}
      />
    ),
  },
  {
    id: "first-sign-in",
    title: "First sign-in",
    body: (
      <>
        <p>The first start has no accounts. The setup has seven steps.</p>
        <Timeline
          items={[
            { title: "Setup code", body: <p className="muted">From the server's log, or <code>REPOMEMO_SETUP_CODE</code> if you set one.</p> },
            { title: "System administrator", body: <p className="muted">Name, email and a password of at least 12 characters. This account runs the server.</p> },
            { title: "Check the server", body: <p className="muted">The page reports what it found and what to fix.</p> },
            { title: "Access", body: <p className="muted">Who may join. The defaults are safe.</p> },
            { title: "Logging", body: <p className="muted">What is recorded, and for how long.</p> },
            { title: "First workspace", body: <p className="muted">An organization name and, if you like, a workspace name.</p> },
            { title: "Review and finish", body: <p className="muted">You land signed in on the new organization.</p> },
          ]}
        />
      </>
    ),
  },
  {
    id: "after",
    title: "Before anyone depends on it",
    body: (
      <Checks
        items={[
          <>Look at <i>System › Overview</i>: the version, the database, free disk and last backup.</>,
          <>Check that <code>https://&lt;host&gt;/health</code> answers, and that a search finds a file you added.</>,
          <>
            <a href="/docs/how-to/#backup">Make the first backup</a> and copy it off the machine.
          </>,
          "Turn on what you want: mail, AI providers, Office previews, monitoring. Each is off until you do.",
          <>
            <a href="/docs/people/#invite">Invite your team.</a>
          </>,
        ]}
      />
    ),
  },
];

const EVENTS_NGINX = `# The live event streams: no buffering, no cache
location ~ ^/v1/(workspaces/[^/]+/events|system/events)$ {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header Connection "";
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 1h;
}`;

const CADDY = `memo.example.com {
	encode zstd gzip

	header {
		Strict-Transport-Security "max-age=31536000"
		-Server
	}

	# One address for the app and the API; live events are not buffered.
	reverse_proxy 127.0.0.1:3020 {
		flush_interval -1
		transport http {
			response_header_timeout 180s
		}
	}
}`;

const TRAEFIK = `services:
  repomemo:
    loadBalancer:
      servers:
        - url: "http://127.0.0.1:8080"
      # Live event streams arrive as they happen.
      responseForwarding:
        flushInterval: "1ms"
      passHostHeader: true`;

export const loadBalancing: Section[] = [
  {
    id: "shape",
    title: "One server behind the front door",
    body: (
      <>
        <Flow
          label="Traffic passes these in turn"
          nodes={[
            { Icon: Browser, title: "People", text: "https on ports 80 and 443" },
            { Icon: ShieldCheck, title: "Proxy or load balancer", text: "Ends TLS, passes the client's address" },
            { Icon: HardDrives, title: "RepoMemo", text: "127.0.0.1:8080 in containers, :3020 direct" },
          ]}
        />
        <Note warn>
          A load balancer works as the front door of <b>one</b> RepoMemo server. Sharing traffic between several servers is not supported:{" "}
          <a href="/docs/scaling/#several">see Scaling</a>.
        </Note>
      </>
    ),
  },
  {
    id: "choose",
    title: "Choose a front door",
    body: (
      <Cards
        items={[
          { Icon: ShieldCheck, title: "The built-in edge", text: "Containers: Caddy with a Let's Encrypt certificate, on unless you pass --no-edge." },
          { Icon: Plugs, title: "Your proxy or load balancer", text: "Leave edge out of COMPOSE_PROFILES and point yours at 127.0.0.1:8080." },
          { Icon: TreeStructure, title: "The API alone", text: "deploy/api.yml publishes the server on 127.0.0.1:3020, with no web client." },
          { Icon: HardDrives, title: "Direct install", text: "Caddy or nginx in front. On Windows, Caddy, or IIS with response buffering off." },
        ]}
      />
    ),
  },
  {
    id: "rules",
    title: "What every front door must do",
    body: (
      <>
        <Checks
          items={[
            <>Pass the client's address in <code>X-Forwarded-For</code>, or everyone shares one rate limit and lockout.</>,
            <>Not buffer the live event streams: <code>/v1/workspaces/&lt;id&gt;/events</code> and <code>/v1/system/events</code>.</>,
            "Allow long uploads, and wait at least as long as the server's 120 second request timeout.",
            "Serve the app and the API on one host name, and send HSTS.",
          ]}
        />
        <Code label="Tell the server (.env or repomemo.env)">
          {"REPOMEMO_PUBLIC_URL=https://memo.example.com\nREPOMEMO_ALLOWED_ORIGIN=https://memo.example.com\nREPOMEMO_TRUST_PROXY=true\n# when the proxy is on another machine:\nREPOMEMO_TRUSTED_PROXIES=<its address>"}
        </Code>
      </>
    ),
  },
  {
    id: "health",
    title: "Health checks",
    body: (
      <>
        <Table
          head={["Address", "Answers", "Use it for"]}
          rows={[
            [<code>GET /health</code>, "200 while the process is alive, with the version", "Knowing what runs"],
            [<code>GET /health/ready</code>, "200 when the database answers, 503 when it does not", "Load balancer and orchestrator probes"],
          ]}
        />
        <p className="muted">
          Asked with an administrator's token, <code>/health/ready</code> also names in <code>problems</code> what else needs attention, such as a full disk.
          Health checks, sign-in and the event streams are not counted in the limit on requests served at once.
        </p>
      </>
    ),
  },
  {
    id: "samples",
    title: "Sample configurations",
    body: (
      <>
        <Tabs
          label="Proxy"
          tabs={[
            ["nginx", <Code key="nginx" label="nginx, event streams">{EVENTS_NGINX}</Code>],
            ["Caddy", <Code key="caddy" label="Caddyfile, direct install">{CADDY}</Code>],
            ["Traefik", <Code key="traefik" label="Traefik, file provider">{TRAEFIK}</Code>],
          ]}
        />
        <p className="muted">
          These are parts. The whole files are in <a href={doc("deploy/proxies/README.md")}>deploy/proxies</a> and{" "}
          <a href={doc("deploy/direct/Caddyfile")}>deploy/direct</a>.
        </p>
        <Note>Do not open port 3020 to people: it is for the front door on the same machine.</Note>
      </>
    ),
  },
];

const MEASURED: [name: string, measured: number, target: number | null][] = [
  ["Keyword search, p95", 63, 300],
  ["Meaning search, p95", 112, null],
  ["Dashboard queries, p95", 6, 500],
  ["Knowledge map, first load", 500, 2000],
  ["Health, first load", 400, 2000],
];

const PLANNED = [
  "Start a process as web, worker or both",
  "Jobs claimed by one worker, events and limits shared between servers",
  "Sessions that work on any server, and upgrades one server at a time",
  "Read replicas, Kubernetes files and a load balancer guide",
];

export const scaling: Section[] = [
  {
    id: "shape",
    title: "Scale up, not out",
    body: (
      <>
        <p>
          A team server is one process, so you scale it by giving its machine more, and by setting its limits to match. Its database is SQLite in the data folder,
          or <a href="/docs/requirements/#database">PostgreSQL</a>, which can have a machine of its own.
        </p>
        <Cards
          items={[
            { Icon: Cpu, title: "Processors", text: "Indexing and previews use the most. As many documents are read at once as there are processors." },
            { Icon: Memory, title: "Memory", text: "For documents being read, the meaning-search index and SQLite's page cache." },
            { Icon: HardDrive, title: "Disk", text: "Stored files, previews and backups. Uploads stop before the disk is full." },
          ]}
        />
        <Code label="Cap a container (docker-compose.yml, under a service)">{'deploy:\n  resources:\n    limits: { memory: 2g, cpus: "2" }'}</Code>
      </>
    ),
  },
  {
    id: "limits",
    title: "Limits you can turn",
    body: (
      <>
        <p className="muted">
          Set in <i>System › Settings</i> or the environment; <code>0</code> turns a limit off. Those marked † are environment only.
        </p>
        <Table
          head={["Setting", "Default", "What it limits"]}
          rows={(
            [
              ["MAX_IN_FLIGHT", "64", "Requests served at once"],
              ["MAX_IN_FLIGHT_PER_ACCOUNT", "32", "Requests at once for one account or token"],
              ["HEAVY_REQUESTS_PER_MINUTE", "240", "Searches and reports, per person"],
              ["AI_REQUESTS_PER_HOUR", "120", "Interactive AI, per person"],
              ["BACKGROUND_AI_PER_DAY", "2,000", "Embedding batches and image descriptions, per workspace"],
              ["UPLOADS_PER_HOUR", "600", "Uploads, per person"],
              ["MAX_UPLOAD_MB †", "10", "Size of one file"],
              ["UPLOAD_INFLIGHT_MB †", "512", "Uploads arriving at the same time"],
              ["WORKSPACE_STORAGE_MB", "20,480", "Storage of one workspace"],
              ["WORKSPACES_PER_PERSON", "25", "Workspaces one person creates"],
              ["DISK_FLOOR_MB", "1,024", "Free disk below which uploads stop"],
              ["VECTOR_INDEX_MB", "512", "Memory for meaning search"],
              ["SQLITE_CACHE_MB", "32", "SQLite: page cache of each read connection"],
              ["SQLITE_MMAP_MB", "256", "SQLite: memory-mapped reads of each read connection"],
              ["DOCUMENT_TIMEOUT_SECONDS", "60", "Time to read one document"],
              ["DOCUMENT_MEMORY_MB", "1,024", "Memory to read one document"],
            ] as const
          ).map(([name, value, what]) => [<code key="name">REPOMEMO_{name}</code>, value, what])}
        />
        <p className="muted">
          On PostgreSQL, <code>REPOMEMO_DATABASE_CONNECTIONS</code> † sets the connections for requests: twice the processors, between 8 and 32, unless set.
          Background work has a third as many besides. Keep the database's <code>max_connections</code> above their sum, and give{" "}
          <code>shared_buffers</code> a quarter of the memory of its machine.
        </p>
      </>
    ),
  },
  {
    id: "measured",
    title: "What has been measured",
    body: (
      <>
        <p>A workspace of 50,000 passages on a release build with SQLite, at version 0.1.76. The machine was not recorded. Nothing is measured on PostgreSQL yet.</p>
        <ul className="bars">
          {MEASURED.map(([name, measured, target]) => (
            <li key={name}>
              <span>{name}</span>
              <strong>{measured} ms</strong>
              {target ? (
                <>
                  <span className="bar" aria-hidden="true">
                    <i style={{ width: `${Math.max(2, (measured / target) * 100)}%` }} />
                  </span>
                  <small className="muted">target under {target.toLocaleString("en")} ms</small>
                </>
              ) : (
                <small className="muted">no target set</small>
              )}
            </li>
          ))}
        </ul>
        <Note warn>
          How many people one server carries at once is <b>not measured yet</b>. A load script for 50 and 200 people is in the repository (
          <a href={doc("mindmap/technical/performance.md")}>performance.md</a>, § 5).
        </Note>
      </>
    ),
  },
  {
    id: "several",
    title: "Several servers: planned",
    body: (
      <>
        <p>
          Running more than one server is <b>not possible today</b>. A second server on the same data folder refuses to start, two servers must not share a
          PostgreSQL database, and a SQLite database does not belong on a network share.
        </p>
        <p>The roadmap plans it, as web and worker processes around a shared PostgreSQL database. None of this is in a release yet:</p>
        <Checks planned items={PLANNED} />
        <p className="muted">
          Plans can change: <a href={doc("mindmap/RELEASES_0.15.md")}>the roadmap</a>.
        </p>
      </>
    ),
  },
];
