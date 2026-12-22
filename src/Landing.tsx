// The part of the page that shows what RepoMemo is. The pictures of the product are illustrations with
// made-up content, and say so; what they claim is in RepoMemo's README, PRIVACY.md and docs/PERSONAL.md.
import {
  Brain,
  ChatText,
  CheckCircle,
  DownloadSimple,
  EnvelopeSimple,
  FileCode,
  FileDoc,
  FilePdf,
  Files,
  FolderOpen,
  GearSix,
  GitBranch,
  GithubLogo,
  House,
  Image,
  MagnifyingGlass,
  Notebook,
  ShieldCheck,
} from "@phosphor-icons/react";
import { BrandLoader } from "./BrandLoader";

const SOURCES = [
  { name: "Git repositories", Icon: GitBranch },
  { name: "Code and Markdown", Icon: FileCode },
  { name: "Word, Excel, PowerPoint", Icon: FileDoc },
  { name: "PDFs", Icon: FilePdf },
  { name: "Emails", Icon: EnvelopeSimple },
  { name: "OneNote", Icon: Notebook },
  { name: "Images", Icon: Image },
];

const RESULTS = [
  { path: "docs/runbooks/webhooks.md", text: ["Raise the ", "retry limit", " only after draining the queue."] },
  { path: "server/src/webhooks/deliver.rs", text: ["const ", "RETRY_LIMIT", ": u32 = 5;"] },
  { path: "incidents/delivery-backlog.eml", text: ["We agreed on a ", "retry limit", " after the backlog."] },
];

const MODELS = [
  ["Ollama", "127.0.0.1:11434"],
  ["LM Studio", "127.0.0.1:1234"],
  ["llama.cpp", "127.0.0.1:8080"],
];

const PROMISES = ["No telemetry", "No account", "Works without AI", "Sealed daily backups"];

const STEPS = [
  { title: "Install it", Icon: DownloadSimple, text: "Open RepoMemo and choose On this computer. It makes your database and signs you in." },
  { title: "Add what you have", Icon: FolderOpen, text: "Drop in files and folders, write notes, or connect a git repository." },
  { title: "Search and ask", Icon: ChatText, text: "Find it by keyword at once. Add a local model to ask questions and get cited answers." },
];

function ProductWindow() {
  return (
    <figure className="showcase">
      <div
        className="window"
        role="img"
        aria-label="Illustration of RepoMemo answering why webhook retries stop at five, beside the two files and line ranges the answer cites."
      >
        <div className="window-bar">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span>RepoMemo · Payments service</span>
        </div>
        <div className="window-body">
          <div className="rail">
            <House size={18} />
            <Files size={18} />
            <span className="current">
              <MagnifyingGlass size={18} />
            </span>
            <Brain size={18} />
            <GearSix size={18} />
          </div>
          <div className="answer">
            <div className="field">
              <MagnifyingGlass size={16} />
              Why do we stop retrying a webhook after five attempts?
            </div>
            <span className="tag">
              <ChatText size={14} /> AI-generated answer
            </span>
            <p>
              So that a dead endpoint cannot fill the delivery queue. <sup>1</sup>
            </p>
            <p>
              The limit was set after a backlog delayed every other delivery. Raise it only after draining the queue. <sup>2</sup>
            </p>
            <span className="button small">
              <Brain size={14} /> Save as memory card
            </span>
          </div>
          <div className="cited">
            <strong>Sources</strong>
            <div className="source">
              <span className="path">
                <FileCode size={16} /> deliver.rs
              </span>
              <span className="muted">lines 118–131</span>
              <pre>
                <code>
                  {"const RETRY_LIMIT: u32 = 5;\n\n"}
                  <mark>{"if attempt >= RETRY_LIMIT {"}</mark>
                  {"\n"}
                  <mark>{"    queue.park(delivery);"}</mark>
                  {"\n}"}
                </code>
              </pre>
            </div>
            <div className="source">
              <span className="path">
                <FileDoc size={16} /> webhooks.md
              </span>
              <span className="muted">lines 42–48</span>
              <p>
                <mark>Raise the retry limit only after draining the queue.</mark>
              </p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="muted">An illustration with example content.</figcaption>
    </figure>
  );
}

export function Hero({ windows, github }: { windows: boolean; github: string }) {
  return (
    <section className="bare hero" aria-labelledby="hero-title">
      <BrandLoader />
      <p className="pill">
        <ShieldCheck size={16} aria-hidden /> Open source. Runs on your computer.
      </p>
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
      <p className="muted">No account and no server to set up. An early version: not yet 1.0.</p>
      <ProductWindow />
      <ul className="sources" aria-label="What you can put in">
        {SOURCES.map(({ name, Icon }) => (
          <li key={name}>
            <Icon size={20} aria-hidden /> {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Features() {
  return (
    <section className="bare" id="features" aria-labelledby="features-title">
      <h2 id="features-title" className="section-title">
        Everything stays traceable
      </h2>
      <p className="section-lead muted">Keep the evidence, find it again, and see where every answer came from.</p>
      <div className="bento">
        <article className="tile wide">
          <h3>
            <MagnifyingGlass size={20} aria-hidden /> Search all of it at once
          </h3>
          <p className="muted">By keyword with no model at all, and by meaning once you add one.</p>
          <div className="visual" aria-hidden>
            <div className="field">
              <MagnifyingGlass size={16} />
              retry limit
            </div>
            <ul className="rows">
              {RESULTS.map(({ path, text: [before, hit, after] }) => (
                <li key={path}>
                  <FileCode size={18} />
                  <div>
                    <code>{path}</code>
                    <span className="muted">
                      {before}
                      <mark>{hit}</mark>
                      {after}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </article>
        <article className="tile">
          <h3>
            <ChatText size={20} aria-hidden /> Ask a local model
          </h3>
          <p className="muted">RepoMemo looks for a model server on your computer. Your question stays there.</p>
          <ul className="rows visual">
            {MODELS.map(([name, address]) => (
              <li key={name}>
                <CheckCircle size={18} aria-hidden />
                <div>
                  <strong>{name}</strong>
                  <code className="muted">{address}</code>
                </div>
              </li>
            ))}
          </ul>
        </article>
        <article className="tile">
          <h3>
            <Brain size={20} aria-hidden /> Keep what you learn
          </h3>
          <p className="muted">Memory cards hold a conclusion and stay linked to the evidence behind it.</p>
          <div className="visual memory" aria-hidden>
            <strong>Webhook retries stop at five</strong>
            <span className="muted">A dead endpoint must not fill the queue.</span>
            <div>
              <span className="tag">
                <Files size={14} /> 2 citations
              </span>
              <span className="tag">
                <CheckCircle size={14} className="success" /> Reviewed
              </span>
            </div>
          </div>
        </article>
        <article className="tile wide">
          <h3>
            <ShieldCheck size={20} aria-hidden /> Private by default
          </h3>
          <p className="muted">Your files, database and backups stay on your computer. Nothing goes to an AI provider unless you set one up.</p>
          <ul className="promises visual">
            {PROMISES.map((promise) => (
              <li key={promise}>
                <CheckCircle size={20} className="success" aria-hidden /> {promise}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="bare" aria-labelledby="steps-title">
      <h2 id="steps-title" className="section-title">
        From install to first answer
      </h2>
      <ol className="steps">
        {STEPS.map(({ title, Icon, text }) => (
          <li key={title}>
            <span className="step-icon">
              <Icon size={24} aria-hidden />
            </span>
            <h3>{title}</h3>
            <p className="muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
