// Day-to-day procedures, people and troubleshooting. From docs/RUNBOOK.md, docs/DEPLOYMENT.md,
// docs/SECURITY_ADMIN.md, docs/ADMIN_GUIDE.md, docs/USER_GUIDE.md, docs/TEAM_ACCESS_OPERATIONS.md and
// docs/TROUBLESHOOTING.md of RepoMemo.
import { Browser, CheckCircle, Gear, Heartbeat, Key, Minus, Scroll, UserCircle, UsersThree, Wrench } from "@phosphor-icons/react";
import { doc } from "../../links";
import { Cards, Checks, Code, Note, Table, Tabs, Timeline, type Section } from "../blocks";

export const howTo: Section[] = [
  {
    id: "health",
    title: "Is it healthy?",
    body: (
      <>
        <Code label="Health">{"curl -s http://127.0.0.1:8080/health\ncurl -s -o /dev/null -w '%{http_code}\\n' http://127.0.0.1:8080/health/ready\nrepomemo-console status"}</Code>
        <Table
          head={["Signal", "Healthy"]}
          rows={[
            [<code>/health</code>, "200, status ok, the version you expect, setup_required false"],
            [<code>/health/ready</code>, "200. A 503 means the database does not answer"],
            [<code>status</code>, "Free disk above the floor, queues draining, a recent backup"],
            [<code>docker compose ps</code>, "Every service healthy"],
          ]}
        />
        <Note>
          <code>repomemo-console</code> needs a system administrator's session or a token with the system scope. A command that changes something only previews it until
          you add <code>--yes</code>. In containers, start with <code>docker compose exec server</code>.
        </Note>
      </>
    ),
  },
  {
    id: "logs",
    title: "Read the logs",
    body: (
      <>
        <Code label="Logs">{"repomemo-console logs --category security --level warn --limit 50\nrepomemo-console logs --category jobs --level error\ndocker compose logs --since 30m server"}</Code>
        <p className="muted">
          The categories are security, jobs, http, ai and performance. The same events are in <i>System › Logs</i>.
        </p>
      </>
    ),
  },
  {
    id: "backup",
    title: "Back up",
    body: (
      <>
        <Code label="Back up now">{"repomemo-console backup create --yes\nrepomemo-console backup list"}</Code>
        <Checks
          items={[
            <>Automatic every <code>REPOMEMO_BACKUP_INTERVAL_HOURS</code>; the last <code>REPOMEMO_BACKUP_KEEP</code> (7) are kept.</>,
            <>Set <code>REPOMEMO_BACKUP_COPY_DIR</code> to another disk or share, and each backup is copied there and checked.</>,
            <>Seal them with <code>REPOMEMO_BACKUP_KEY</code> if copies leave your control. Keep the key apart: without it they cannot be restored.</>,
            "Environment variables are not in a backup. Keep them in your configuration management.",
          ]}
        />
        <Note warn>An unsealed backup holds the key file. Protect copies like the data itself.</Note>
      </>
    ),
  },
  {
    id: "restore",
    title: "Restore",
    body: (
      <>
        <p>A restore never overwrites the running data. It makes a new environment beside it, and you choose when to attach it.</p>
        <Timeline
          items={[
            { title: "Restore into a new environment", body: <Code label="Restore">{"repomemo-console backup restore backup-20261014-020000 restored-2026-10 --yes"}</Code> },
            { title: "Attach it", body: <p>In <i>System › Settings › Environment</i>, or set <code>REPOMEMO_SERVER_DATA_DIR=restored-2026-10</code> and restart.</p> },
            { title: "Check it", body: <p>Sign in, compare the counts in <i>System › Overview</i> and run a search.</p> },
          ]}
        />
        <Note>Try a restore once, on a spare machine, before you need it.</Note>
      </>
    ),
  },
  {
    id: "upgrade",
    title: "Upgrade and roll back",
    body: (
      <>
        <p>
          Back up first and copy the backup off the machine, then read the <i>Upgrading</i> notes of each version you skip in the{" "}
          <a href={doc("CHANGELOG.md")}>changelog</a>.
        </p>
        <Tabs
          label="Install type"
          tabs={[
            ["Containers", <Code key="c" label="Upgrade">{"deploy/upgrade.sh --version X.Y.Z --token-file <file with a system token>"}</Code>],
            ["Direct, Linux", <Code key="l" label="From the new archive's folder">{"sudo sh service/install.sh --start"}</Code>],
            ["Direct, Windows", <Code key="w" label="Administrator PowerShell">{".\\service\\install.ps1 -Start"}</Code>],
          ]}
        />
        <p className="muted">
          The container script backs up, pulls, restarts and waits until every service is healthy, and puts the old version back if not. It has not yet been run
          against released images.
        </p>
        <Note warn>
          A database change that has run is not undone. To go back, restore the pre-upgrade backup into a new environment and start the old release on it.
        </Note>
      </>
    ),
  },
  {
    id: "secrets",
    title: "Secrets",
    body: (
      <Table
        head={["Secret", "Protects", "If it changes"]}
        rows={[
          [<code>REPOMEMO_JWT_SECRET</code>, "Sessions and short-lived file links", "Everyone is signed out; nothing is lost"],
          [<code>REPOMEMO_SECRET_KEY</code>, "Stored AI provider keys and repository tokens", "Enter each of them again"],
          [<code>REPOMEMO_BACKUP_KEY</code>, "Sealed backups", <>Keep the old one in <code>REPOMEMO_BACKUP_KEY_PREVIOUS</code> until they are sealed again</>],
        ]}
      />
    ),
  },
  {
    id: "monitor",
    title: "Watch it",
    body: (
      <>
        <p>
          <code>GET /v1/system/metrics</code> answers in OpenMetrics format to a token with the system scope. In containers, the <code>monitoring</code> profile adds
          Prometheus.
        </p>
        <Table
          head={["Alert on", "When"]}
          rows={[
            [<code>repomemo_disk_free_bytes</code>, "Below twice the disk floor"],
            [<code>repomemo_backup_last_timestamp_seconds</code>, "Older than a day and a half"],
            [<code>rate(repomemo_http_server_errors_total[5m])</code>, "Above 0 for ten minutes"],
            [<code>repomemo_jobs{'{status="failed"}'}</code>, "Rising"],
            [<code>repomemo_indexing_queued</code>, "Not falling for an hour"],
          ]}
        />
      </>
    ),
  },
];

const yes = <CheckCircle size={18} className="success" role="img" aria-label="Yes" />;
const no = <Minus size={16} weight="bold" className="muted" role="img" aria-label="No" />;

export const people: Section[] = [
  {
    id: "accounts",
    title: "Who does what",
    body: (
      <Cards
        items={[
          { Icon: Wrench, title: "Host operator", text: "Has a shell on the machine: installs, edits settings, runs backup scripts. Not a RepoMemo account." },
          { Icon: Gear, title: "System administrator", text: "Made in the first-run setup. Runs the server: users, settings, logs, backups, audit." },
          { Icon: UsersThree, title: "Organization and workspace admins", text: "Invite people, choose AI settings, link repositories." },
          { Icon: UserCircle, title: "Members and viewers", text: "Members add and change evidence, tasks and memory. Viewers read." },
        ]}
      />
    ),
  },
  {
    id: "roles",
    title: "Workspace roles",
    body: (
      <>
        <Table
          head={["", "Owner", "Admin", "Member", "Viewer"]}
          rows={[
            ["Read, search, ask the AI", yes, yes, yes, yes],
            ["Add and change evidence", yes, yes, yes, no],
            ["Memory cards, tasks, comments", yes, yes, yes, no],
            ["Act on health findings", yes, yes, no, no],
            ["Invite and remove people", yes, yes, no, no],
            ["Set up AI, link repositories", yes, yes, no, no],
            ["Rename or delete the workspace", yes, no, no, no],
          ]}
        />
        <p className="muted">Admins can grant member or viewer only, and can limit who may use AI.</p>
      </>
    ),
  },
  {
    id: "invite",
    title: "Invite people",
    body: (
      <>
        <Timeline
          items={[
            { title: "Enter an email and a role", body: <p className="muted">Registration is closed by default, so people join by invitation.</p> },
            { title: "Send the link", body: <p className="muted">RepoMemo emails it, or shows it to copy when no mail is set up.</p> },
            { title: "They accept", body: <p className="muted">The link works once, only for that address, for seven days.</p> },
          ]}
        />
        <p>Joining an organization gives access to all its workspaces. A workspace guest sees only that workspace.</p>
      </>
    ),
  },
  {
    id: "join",
    title: "Join your team",
    body: (
      <Cards
        items={[
          { Icon: Browser, title: "Open the invitation", text: "Choose a password. RepoMemo runs in your browser." },
          { Icon: Key, title: "Turn on two-step sign-in", text: "In Profile, with an authenticator app. Keep the recovery codes outside RepoMemo." },
        ]}
      />
    ),
  },
  {
    id: "leave",
    title: "When someone leaves",
    body: (
      <>
        <p>
          <i>System › Users › Offboard account</i> previews what they own, hands their work to someone you choose, deactivates the account and checks that access was
          revoked.
        </p>
        <Note>Sign-in through a provider (OpenID Connect, one provider) has not been rehearsed against a real one. Try it on a test server before you require it.</Note>
      </>
    ),
  },
];

const problems = (rows: [says: string, cause: string, fix: string][]) => (
  <div className="problems">
    {rows.map(([says, cause, fix]) => (
      <details key={says}>
        <summary>{says}</summary>
        <p className="muted">{cause}</p>
        <p>
          <b>Fix:</b> {fix}
        </p>
      </details>
    ))}
  </div>
);

export const troubleshooting: Section[] = [
  {
    id: "checks",
    title: "Three checks first",
    body: (
      <>
        <Cards
          items={[
            { Icon: Wrench, title: "Check the settings", text: <>Run the server with <code>--check-config</code>: it says whether it can start, without serving.</> },
            { Icon: Heartbeat, title: "Ask for health", text: "/health names the version. /health/ready answers 200 when the database does." },
            { Icon: Scroll, title: "Read the log", text: "docker compose logs server, or System › Logs." },
          ]}
        />
        <Code label="Check the settings in a container">{"docker compose run --rm server repomemo-server --check-config"}</Code>
      </>
    ),
  },
  {
    id: "start",
    title: "The server will not start",
    body: problems([
      ["REPOMEMO_JWT_SECRET is required", "A team server was started with no secret to sign sessions with.", "Set 32 or more random characters. deploy/init.sh does this."],
      ["… is reachable from other machines over plain HTTP", "The server listens on all interfaces without TLS.", "Put a front door before it, or on a network you trust set REPOMEMO_ALLOW_INSECURE_HTTP=true."],
      ["… is not writable", "A read-only mount, or a volume that belongs to another account.", "Give the service account write access (user 10001 in containers)."],
      ["… is full", "Less than 16 MiB free.", "Free space or use a larger volume."],
      ["… it was written by a newer RepoMemo", "The database has a change this release does not know. Nothing was changed.", "Start the newer release, or restore a backup made before the upgrade."],
    ]),
  },
  {
    id: "setup",
    title: "First-run setup",
    body: problems([
      ["The setup code is not correct", "The code typed is not the server's.", "Read it from docker compose logs server, or use REPOMEMO_SETUP_CODE."],
      ["This server already has its system administrator", "Someone finished the first step.", "Sign in, or ask that person for an account or a reset link."],
      ["This server is already set up", "Setup is complete.", "Use System instead of the setup pages."],
    ]),
  },
  {
    id: "running",
    title: "While it runs",
    body: problems([
      ["Nobody can sign in after a restart", "REPOMEMO_JWT_SECRET changed.", "Restore the old value."],
      ["AI provider keys show as missing", "REPOMEMO_SECRET_KEY differs after a restore or a move.", "Restore the old key, or enter the keys again."],
      ["Live updates stop after a minute", "The proxy buffers or times out the event streams.", "Use the event-stream settings under HTTPS and load balancing."],
      ["Everyone shares one rate limit", "The server sees the proxy's address as everyone's.", "Set REPOMEMO_TRUST_PROXY=true and have the proxy send X-Forwarded-For."],
      ["Uploads answer 507", "Free disk is under the floor.", "Free space or lower REPOMEMO_DISK_FLOOR_MB."],
      ["Uploads answer 413 workspace_full", "The workspace is at its allowance.", "Delete evidence or raise REPOMEMO_WORKSPACE_STORAGE_MB."],
      ["Uploads answer 503 uploads_busy", "Too many uploads are arriving together.", "The sender retries; or raise REPOMEMO_UPLOAD_INFLIGHT_MB."],
      ["Search is slow after a restart", "The first search in each workspace builds its vector index.", "Nothing: later searches are quick."],
    ]),
  },
];
