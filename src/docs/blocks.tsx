// The pieces the documentation is drawn with.
import { ArrowRight, CheckCircle, Clock, Info, WarningCircle, type Icon } from "@phosphor-icons/react";
import { useState, type ReactNode } from "react";
import { CopyButton } from "../CopyButton";

export type Section = { id: string; title: string; body: ReactNode };

export function Code({ label, children }: { label: string; children: string }) {
  return (
    <figure className="code">
      <figcaption>
        <span>{label}</span>
        <CopyButton value={children} label={label} />
      </figcaption>
      <pre tabIndex={0}>
        <code>{children}</code>
      </pre>
    </figure>
  );
}

export function Tabs({ label, tabs }: { label: string; tabs: [string, ReactNode][] }) {
  const [chosen, setChosen] = useState(0);
  return (
    <div className="tabs">
      <div className="tab-bar" role="group" aria-label={label}>
        {tabs.map(([name], index) => (
          <button type="button" key={name} aria-pressed={index === chosen} onClick={() => setChosen(index)}>
            {name}
          </button>
        ))}
      </div>
      {tabs.map(([name, body], index) => (
        <div key={name} hidden={index !== chosen}>
          {body}
        </div>
      ))}
    </div>
  );
}

export function Timeline({ items }: { items: { title: string; body?: ReactNode }[] }) {
  return (
    <ol className="timeline">
      {items.map(({ title, body }) => (
        <li key={title}>
          <h3>{title}</h3>
          {body}
        </li>
      ))}
    </ol>
  );
}

export function Cards({ items }: { items: { Icon: Icon; title: string; text: ReactNode; href?: string }[] }) {
  return (
    <ul className="cards">
      {items.map(({ Icon, title, text, href }) => {
        const inside = (
          <>
            <Icon size={28} aria-hidden />
            <strong>{title}</strong>
            <span className="muted">{text}</span>
            {href && <ArrowRight className="go" size={16} aria-hidden />}
          </>
        );
        return <li key={title}>{href ? <a href={href}>{inside}</a> : <div>{inside}</div>}</li>;
      })}
    </ul>
  );
}

export function Stats({ items }: { items: [value: string, name: string, note: string][] }) {
  return (
    <dl className="stats">
      {items.map(([value, name, note]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>
            <strong>{value}</strong>
            <span className="muted">{note}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="table" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, column) => (
                <td key={column}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({ warn = false, children }: { warn?: boolean; children: ReactNode }) {
  const Mark = warn ? WarningCircle : Info;
  return (
    <div className={warn ? "note warn" : "note"}>
      <Mark size={20} aria-hidden />
      <div>{children}</div>
    </div>
  );
}

/** Boxes in the order a request passes them; side by side when there is room, else one under another. */
export function Flow({ label, nodes }: { label: string; nodes: { Icon: Icon; title: string; text: string }[] }) {
  return (
    <ol className="flow" aria-label={label}>
      {nodes.map(({ Icon, title, text }) => (
        <li key={title}>
          <Icon size={28} aria-hidden />
          <strong>{title}</strong>
          <span className="muted">{text}</span>
        </li>
      ))}
    </ol>
  );
}

/** `planned`: things that do not exist yet, so they are not ticked. */
export function Checks({ items, planned = false }: { items: ReactNode[]; planned?: boolean }) {
  const Mark = planned ? Clock : CheckCircle;
  return (
    <ul className={planned ? "checks planned" : "checks"}>
      {items.map((item, index) => (
        <li key={index}>
          <Mark size={18} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
