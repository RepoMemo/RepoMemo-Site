import { AppleLogo, CheckCircle, DownloadSimple, IconContext, LinuxLogo, Moon, Sun, UploadSimple, UsersThree, WarningCircle, WindowsLogo } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type DragEvent } from "react";
import { About } from "./About";
import { CopyButton } from "./CopyButton";
import { Docs } from "./docs/Docs";
import { pageAt, withSlash } from "./docs/pages";
import { Features, Hero, Steps } from "./Landing";
import { doc, github, repo } from "./links";
import releaseData from "./release.json";
import { useReveal } from "./reveal";
import { usePath } from "./router";
import { titleOf } from "./seo";

type File_ = { name: string; os: string; label: string; size: number; url: string; sha256: string };
type Release = { version: string; date: string; url: string; sumsUrl: string; files: File_[] };

const { release } = releaseData as { release: Release | null };

const SYSTEMS = [
  { id: "windows", name: "Windows", Icon: WindowsLogo, soon: "Next release", missing: "The first Windows download arrives with the next release." },
  { id: "macos", name: "macOS", Icon: AppleLogo, soon: "Coming soon", missing: "The personal edition is not available for macOS yet." },
  { id: "linux", name: "Linux", Icon: LinuxLogo, soon: "Coming soon", missing: "The personal edition is not available for Linux yet." },
];

const megabytes = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

function Downloads() {
  return (
    <section className="bare" id="download" aria-labelledby="download-title">
      <h2 id="download-title" className="section-title">
        Download
      </h2>
      <p className="section-lead muted">
        {release ? (
          <>
            Version <a href={release.url}>{release.version}</a>, published {new Date(release.date).toLocaleDateString("en", { dateStyle: "long", timeZone: "UTC" })}. The newest release
            is the supported one: it gets the security fixes.
          </>
        ) : (
          "There is no release to download yet. The first one will appear here with its checksums."
        )}
      </p>
      <div className="systems">
        {SYSTEMS.map(({ id, name, Icon, soon, missing }) => {
          const files = release?.files.filter((file) => file.os === id) ?? [];
          return (
            <div className={files.length ? "os has-files" : "os"} key={id}>
              <div className="os-head">
                <span className="os-logo">
                  <Icon size={72} aria-hidden />
                </span>
                <h3>{name}</h3>
                <span className="tag">
                  {files.length > 0 && <CheckCircle size={14} className="success" aria-hidden />}
                  {files.length ? "Available" : soon}
                </span>
              </div>
              {files.length === 0 ? (
                <p className="muted">{missing}</p>
              ) : (
                <div className="os-files">
                  {files.map((file, index) => (
                    <div className="file" key={file.name}>
                      <div className="file-head">
                        <div>
                          <strong>{file.label}</strong>
                          <span className="muted">
                            {file.name} · {megabytes(file.size)}
                          </span>
                        </div>
                        <a className={index === 0 ? "button main large" : "button large"} href={file.url}>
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
              )}
            </div>
          );
        })}
      </div>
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

function Home() {
  return (
    <>
      <Hero windows={release?.files.some((file) => file.os === "windows") ?? false} github={github} />
      <Steps />
      <Downloads />
      <div className="pair">
        {release && <FileCheck files={release.files} />}
        <Commands />
      </div>
      <Features />
      <section className="team" aria-labelledby="team-title">
        <div>
          <h2 id="team-title">For a team</h2>
          <p className="muted">Run RepoMemo on your own server, with workspaces and roles.</p>
        </div>
        <a className="button large" href="/docs/install/">
          <UsersThree size={18} aria-hidden /> Install it for a team
        </a>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <p>
        <a href="/">Go to the home page</a> or <a href="/docs/">read the documentation</a>.
      </p>
    </section>
  );
}

export function App({ url }: { url: string }) {
  const path = usePath(url);
  const page = pageAt(path);
  const home = path === "/" || path === "/index.html";
  const about = withSlash(path) === "/about/";
  useReveal(path);
  // The built page is drawn light; the visitor's choice, already on <html>, is read once the page runs.
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const toggle = () => {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    setDark(!dark);
  };

  // The browser's tab names the page; the same names are in the pages' own files.
  useEffect(() => {
    document.title = titleOf(path);
  }, [path]);

  return (
    <IconContext.Provider value={{ weight: "fill" }}>
      <header>
        <a className="home" href="/">
          <img className="logo light-only" src="/RM-logofull.svg" alt="RepoMemo" width="212" height="44" />
          <img className="logo dark-only" src="/RM-logofull-dark.svg" alt="RepoMemo" width="212" height="44" />
        </a>
        <nav>
          <a href="/#how">How it works</a>
          <a href="/#download">Download</a>
          <a href="/#features">Features</a>
          <a href="/docs/" aria-current={page ? "true" : undefined}>
            Docs
          </a>
          <a href={github}>GitHub</a>
          <button type="button" className="button small" onClick={toggle} aria-label={dark ? "Use the light theme" : "Use the dark theme"}>
            {dark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
          </button>
        </nav>
      </header>
      <main tabIndex={-1}>{home ? <Home /> : page ? <Docs page={page} /> : about ? <About /> : <NotFound />}</main>
      <footer>
        <a href="/about/">About</a>
        <a href="/docs/">Documentation</a>
        <a href="/docs/install/">Team install</a>
        <a href={doc("LICENSE")}>MIT license</a>
        <a href={doc("PRIVACY.md")}>Privacy</a>
        <a href={doc("SECURITY.md")}>Security</a>
        <a href={doc("SUPPORT.md")}>Support</a>
        <a href={doc("TRADEMARK.md")}>Name and logo</a>
      </footer>
    </IconContext.Provider>
  );
}
