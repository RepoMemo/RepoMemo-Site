// The hero's picture of the app: RepoMemo's own frame (top bar, workspace rail, tabs) on its Retrieval page,
// with made-up content. The wording and layout follow apps/desktop in the RepoMemo repository.
import { Bell, Brain, Buildings, CaretDown, Code, Database, DeviceMobile, GearSix, MagnifyingGlass, Moon, Notebook, Plus, Users } from "@phosphor-icons/react";

const WORKSPACES = [
  { name: "Payments service", Icon: Code },
  { name: "Platform runbooks", Icon: Database },
  { name: "Mobile app", Icon: DeviceMobile },
];

const TABS = ["Overview", "Files", "Knowledge", "Work", "Insights"];

const FILTERS = [
  ["File type", "All"],
  ["Language", "All"],
  ["Source", "All"],
  ["Evidence state", "Current"],
];

const HITS = [
  {
    title: "deliver.rs",
    kind: "Code · payments-service",
    path: "server/src/webhooks/deliver.rs · lines 118–131",
    snippet: ["const ", "RETRY_LIMIT", ": u32 = 5;  // then the delivery is parked"],
  },
  {
    title: "Webhook runbook",
    kind: "Markdown · payments-service",
    path: "docs/runbooks/webhooks.md · lines 42–48",
    snippet: ["Raise the ", "retry limit", " only after draining the queue."],
  },
];

export function AppWindow() {
  return (
    <div className="showcase">
      <div
        className="app"
        data-drift="0.05"
        role="img"
        aria-label="Illustration of the RepoMemo app: a workspace's Retrieval page, with two files found for the words retry limit and a box to ask a question about them."
      >
        <div className="app-top">
          <span>
            <img className="light-only" src="./RM-logofull.svg" alt="" />
            <img className="dark-only" src="./RM-logofull-dark.svg" alt="" />
          </span>
          <span className="app-jump">
            <MagnifyingGlass size={15} />
            <span>Search or jump to…</span>
            <kbd>Ctrl K</kbd>
          </span>
          <span className="app-actions">
            {[Plus, Moon, Bell].map((Icon, index) => (
              <i key={index}>
                <Icon size={15} />
              </i>
            ))}
          </span>
        </div>
        <div className="app-frame">
          <div className="app-rail">
            <p className="app-rail-title">Workspaces</p>
            {WORKSPACES.map(({ name, Icon }, index) => (
              <div className={index === 0 ? "app-space current" : "app-space"} key={name}>
                <span className="app-chip">
                  <Icon size={17} />
                </span>
                <span>
                  <strong>{name}</strong>
                  <small>
                    <Buildings size={12} /> My work
                  </small>
                </span>
              </div>
            ))}
            <div className="app-rail-end">
              <span>
                <Buildings size={17} /> Organizations
              </span>
              <span>
                <b>SL</b> Sam Lee
              </span>
            </div>
          </div>
          <div className="app-main">
            <div className="app-tabs">
              {TABS.map((tab) => (
                <span className={tab === "Insights" ? "current" : undefined} key={tab}>
                  {tab}
                </span>
              ))}
              <span className="app-pinned">
                <Users size={14} /> People
              </span>
              <span className="app-pinned">
                <GearSix size={14} /> Settings
              </span>
            </div>
            <div className="app-tabs sub">
              <span>Health</span>
              <span className="current">Retrieval</span>
            </div>
            <div className="app-page">
              <p className="app-scope">
                <Code size={14} /> Payments service
              </p>
              <p className="app-title">Retrieve evidence</p>
              <p className="muted">Search indexed workspace evidence and inspect the source context behind every result.</p>
              <div className="app-columns">
                <div className="app-results">
                  <div className="app-input">
                    <MagnifyingGlass size={15} /> retry limit
                  </div>
                  <div className="app-filters">
                    {FILTERS.map(([label, value]) => (
                      <span key={label}>
                        <small>{label}</small>
                        <span className="app-input">
                          {value} <CaretDown size={11} />
                        </span>
                      </span>
                    ))}
                    <span className="app-button main">Search</span>
                  </div>
                  <small className="muted">2 matching evidence results for “retry limit”</small>
                  {HITS.map(({ title, kind, path, snippet: [before, hit, after] }) => (
                    <div className="app-hit" key={title}>
                      <span className="app-hit-head">
                        <strong>{title}</strong>
                        <em>Verified</em>
                      </span>
                      <small className="muted">{kind}</small>
                      <code>{path}</code>
                      <small className="muted">Keyword match: “retry limit”</small>
                      <code className="app-snippet">
                        {before}
                        <mark>{hit}</mark>
                        {after}
                      </code>
                    </div>
                  ))}
                </div>
                <div className="app-ask">
                  <p className="app-ask-head">
                    <Brain size={18} /> Ask your evidence
                  </p>
                  <p className="muted">CAIRN answers from the indexed evidence in a new chat, with its sources.</p>
                  <small>Question about the evidence</small>
                  <div className="app-input app-question">Why do we stop retrying a webhook after five attempts?</div>
                  <span className="app-button">
                    <Brain size={14} /> Ask CAIRN
                  </span>
                  <p className="app-saved muted">
                    <Notebook size={14} /> Save an answer as a memory card to keep it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
