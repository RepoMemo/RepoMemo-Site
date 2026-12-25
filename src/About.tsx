import { FAQ } from "./faq";
import { doc, github } from "./links";

export function About() {
  return (
    <div className="about">
      <div className="about-head">
        <h1>About RepoMemo</h1>
        <p className="lead muted">What it is, what it does with your data, and where it runs.</p>
      </div>
      {FAQ.map(([question, answer]) => (
        <section key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
      <section>
        <h2>Read further</h2>
        <ul>
          <li>
            <a href="/docs/">Documentation</a>: install and run it
          </li>
          <li>
            <a href={github}>Source code on GitHub</a>
          </li>
          <li>
            <a href={doc("PRIVACY.md")}>Privacy</a>, <a href={doc("SECURITY.md")}>security</a> and <a href={doc("SUPPORT.md")}>support</a>
          </li>
        </ul>
      </section>
    </div>
  );
}
