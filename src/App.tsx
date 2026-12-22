import { AppleLogo, ChatText, CheckCircle, DownloadSimple, Files, GithubLogo, LinuxLogo, MagnifyingGlass, Moon, Sun, UploadSimple, WarningCircle, WindowsLogo } from "@phosphor-icons/react";
import { useRef, useState, type DragEvent } from "react";
import releaseData from "./release.json";

type File_ = { name: string; os: string; label: string; size: number; url: string; sha256: string };
type Release = { version: string; date: string; url: string; sumsUrl: string; files: File_[] };

const { repo, release } = releaseData as { repo: string; release: Release | null };

const github = `https://github.com/${repo}`;
const doc = (path: string) => `${github}/blob/main/${path}`;

const SYSTEMS = [
  { id: "windows", name: "Windows", Icon: WindowsLogo, missing: "The first Windows download arrives with the next release." },
  { id: "macos", name: "macOS", Icon: AppleLogo, missing: "The personal edition is not available for macOS yet." },
  { id: "linux", name: "Linux", Icon: LinuxLogo, missing: "The personal edition is not available for Linux yet." },
];

const FEATURES = [
  { title: "Keep", Icon: Files, text: "Notes, files, Office documents, PDFs, emails, images and git repositories, in workspaces." },
  { title: "Search", Icon: MagnifyingGlass, text: "By keyword with no model at all, and by meaning once you add one." },
  { title: "Ask", Icon: ChatText, text: "With a local model, get answers that cite the file and lines they came from." },
];

const megabytes = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState("Copy");
  const copy = () => {
    navigator.clipboard
      .writeText(value)
      .then(() => setState("Copied"), () => setState("Copy failed"))
      .finally(() => setTimeout(() => setState("Copy"), 2000));
  };
  return (
    <button type="button" className="button small" onClick={copy} aria-label={`Copy ${label}`}>
      <span aria-live="polite">{state}</span>
    </button>
  );
}

function Hero() {
  const windows = release?.files.some((file) => file.os === "windows");
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-intro">
        <p className="muted">RepoMemo, a memory workspace for technical knowledge</p>
        <h1 id="hero-title">Your technical knowledge, on your own computer</h1>
        <p className="lead">
          Stop hunting through repositories, documents and old notes. RepoMemo keeps them in one place, makes them searchable, and shows the source behind every answer.
        </p>
        <div className="actions">
          <a className="button main large" href="#download">
            <DownloadSimple size={16} aria-hidden /> {windows ? "Download for Windows" : "Downloads"}
          </a>
          <a className="button large" href={github}>
            <GithubLogo size={16} aria-hidden /> View on GitHub
          </a>
        </div>
        <p className="muted">No account and no server to set up. Open source, and an early version: not yet 1.0.</p>
      </div>
      <figure className="example">
        <div className="example-card">
          <p className="question">Why do we stop retrying a webhook after five attempts?</p>
          <p>
            So that a dead endpoint cannot fill the delivery queue. The limit was set after a backlog delayed every other delivery. <sup>1</sup> <sup>2</sup>
          </p>
          <ol>
            <li>
              <code>docs/runbooks/webhooks.md</code>
              <span className="muted">lines 42–48</span>
            </li>
            <li>
              <code>server/src/webhooks/deliver.rs</code>
              <span className="muted">lines 118–131</span>
            </li>
          </ol>
        </div>
        <figcaption className="muted">An example: an answer lists the files and lines it used.</figcaption>
      </figure>
      <ul className="features">
        {FEATURES.map(({ title, Icon, text }) => (
          <li key={title}>
            <h2>
              <Icon size={18} aria-hidden /> {title}
            </h2>
            <p className="muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Downloads() {
  return (
    <section id="download" aria-labelledby="download-title">
      <h2 id="download-title">Download</h2>
      <p className="muted">
        {release ? (
          <>
            Version <a href={release.url}>{release.version}</a>, published {new Date(release.date).toLocaleDateString("en", { dateStyle: "long" })}. The newest release
            is the supported one: it gets the security fixes.
          </>
        ) : (
          "There is no release to download yet. The first one will appear here with its checksums."
        )}
      </p>
      {SYSTEMS.map(({ id, name, Icon, missing }) => {
        const files = release?.files.filter((file) => file.os === id) ?? [];
        return (
          <div className="panel" key={id}>
            <h3>
              <Icon size={18} aria-hidden /> {name}
            </h3>
            {files.length === 0 && <p className="muted">{missing}</p>}
            {files.map((file, index) => (
              <div className="file" key={file.name}>
                <div className="file-head">
                  <div>
                    <strong>{file.label}</strong>
                    <span className="muted">
                      {file.name} · {megabytes(file.size)}
                    </span>
                  </div>
                  <a className={index === 0 ? "button main" : "button"} href={file.url}>
                    <DownloadSimple size={16} aria-hidden /> Download
                  </a>
                </div>
                <div className="hash">
                  <span className="muted">SHA-256</span>
                  <code>{file.sha256}</code>
                  <CopyButton value={file.sha256} label={`the SHA-256 of ${file.name}`} />
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}

type Check = { state: "idle" } | { state: "busy" } | { state: "match"; name: string } | { state: "differs"; sha256: string } | { state: "failed" };

function FileCheck({ files }: { files: File_[] }) {
  const [check, setCheck] = useState<Check>({ state: "idle" });
  // Only the answer for the last file chosen is shown.
  const latest = useRef(0);

  const verify = async (chosen: Blob | undefined) => {
    if (!chosen) return;
    const run = ++latest.current;
    setCheck({ state: "busy" });
    let next: Check;
    try {
      // shortcut: reads the whole file into memory, fine for installers; hash in chunks if downloads pass a few hundred MB.
      const digest = await crypto.subtle.digest("SHA-256", await chosen.arrayBuffer());
      const sha256 = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
      const match = files.find((file) => file.sha256 === sha256);
      next = match ? { state: "match", name: match.name } : { state: "differs", sha256 };
    } catch {
      next = { state: "failed" };
    }
    if (run === latest.current) setCheck(next);
  };

  const drop = (event: DragEvent) => {
    event.preventDefault();
    void verify(event.dataTransfer.files[0]);
  };

  return (
    <section aria-labelledby="check-title">
      <h2 id="check-title">Check your download</h2>
      <p className="muted">The file is read by your browser and is not sent anywhere.</p>
      <label className="drop" onDragOver={(event) => event.preventDefault()} onDrop={drop}>
        <UploadSimple size={32} aria-hidden />
        <span>Drop the downloaded file here, or choose it</span>
        <input type="file" onChange={(event) => void verify(event.target.files?.[0])} onClick={(event) => (event.currentTarget.value = "")} />
      </label>
      <div role="status">
        {check.state === "busy" && <p className="muted">Checking…</p>}
        {check.state === "match" && (
          <p className="result">
            <CheckCircle size={18} weight="fill" className="success" aria-hidden /> This is {check.name}, exactly as published.
          </p>
        )}
        {check.state === "differs" && (
          <p className="result">
            <WarningCircle size={18} weight="fill" className="danger" aria-hidden />
            <span>
              This file matches none of the downloads for this version. Do not run it. Its SHA-256 is <code>{check.sha256}</code>
            </span>
          </p>
        )}
        {check.state === "failed" && <p className="result">This browser could not check the file. Use a command below.</p>}
      </div>
    </section>
  );
}

function Commands() {
  const windows = release?.files.find((file) => file.os === "windows")?.name ?? "RepoMemo-Personal_<version>_x64-setup.exe";
  const commands = [
    ["Windows (PowerShell)", `Get-FileHash .\\${windows} -Algorithm SHA256`],
    ["Check that this project built it (GitHub CLI)", `gh attestation verify .\\${windows} --repo ${repo}`],
  ];
  return (
    <section aria-labelledby="commands-title">
      <h2 id="commands-title">Check it yourself</h2>
      <p className="muted">
        Compare the result with the SHA-256 above{release && <> or with <a href={release.sumsUrl}>SHA256SUMS</a></>}. The second command also proves which workflow and
        commit built the file.
      </p>
      {commands.map(([title, command]) => (
        <div className="command" key={title}>
          <span>{title}</span>
          <div className="hash">
            <code>{command}</code>
            <CopyButton value={command} label={title} />
          </div>
        </div>
      ))}
      <p className="muted">
        The Windows files are not signed with a code-signing certificate yet, so SmartScreen warns the first time. Once the checksum matches, choose <b>More info</b>,
        then <b>Run anyway</b>.
      </p>
    </section>
  );
}

export function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const toggle = () => {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    setDark(!dark);
  };

  return (
    <>
      <header>
        <img className="logo light-only" src="./RM-logofull.svg" alt="RepoMemo" />
        <img className="logo dark-only" src="./RM-logofull-dark.svg" alt="RepoMemo" />
        <nav>
          <a href="#download">Download</a>
          <a href={doc("docs/PERSONAL.md")}>Guide</a>
          <a href={github}>GitHub</a>
          <button type="button" className="button small" onClick={toggle} aria-label={dark ? "Use the light theme" : "Use the dark theme"}>
            {dark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
          </button>
        </nav>
      </header>
      <main>
        <Hero />
        <Downloads />
        {release && <FileCheck files={release.files} />}
        <Commands />
        <section aria-labelledby="team-title">
          <h2 id="team-title">For a team</h2>
          <p className="muted">
            Run RepoMemo on your own server, with workspaces and roles. <a href={doc("docs/INSTALL.md")}>Install it for a team</a>.
          </p>
        </section>
      </main>
      <footer>
        <a href={doc("LICENSE")}>MIT license</a>
        <a href={doc("PRIVACY.md")}>Privacy</a>
        <a href={doc("SECURITY.md")}>Security</a>
        <a href={doc("SUPPORT.md")}>Support</a>
        <a href={doc("TRADEMARK.md")}>Name and logo</a>
      </footer>
    </>
  );
}
