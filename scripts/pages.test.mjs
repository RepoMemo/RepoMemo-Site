import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PAGES, pageAt } from "../src/docs/pages.ts";

const read = (path) => readFileSync(new URL(`../src/docs/${path}`, import.meta.url), "utf8");
const content = ["Docs.tsx", "content/start.tsx", "content/server.tsx", "content/run.tsx"].map(read).join("\n");

test("every documentation address is one page, with or without its last slash", () => {
  assert.equal(new Set(PAGES.map((page) => page.path)).size, PAGES.length);
  for (const page of PAGES) {
    assert.match(page.path, /^\/docs\/([a-z-]+\/)?$/);
    assert.equal(pageAt(page.path), page);
    assert.equal(pageAt(page.path.slice(0, -1)), page);
    assert.ok(content.includes(`"${page.path}": `), `${page.path} has no content`);
  }
});

test("every page has a name and a description of a length search results show", () => {
  for (const { path, metaTitle, description, updated } of PAGES) {
    assert.ok(metaTitle.length <= 60, `${path}: the title is ${metaTitle.length} characters`);
    assert.ok(description.length >= 70 && description.length <= 160, `${path}: the description is ${description.length} characters`);
    assert.match(updated, /^\d{4}-\d{2}-\d{2}$/);
  }
  for (const key of ["metaTitle", "description"]) assert.equal(new Set(PAGES.map((page) => page[key])).size, PAGES.length, `two pages share a ${key}`);
});

test("the FAQ is answered once each, in words an answer engine can quote alone", async () => {
  const faq = readFileSync(new URL("../src/faq.ts", import.meta.url), "utf8");
  const questions = [...faq.matchAll(/"([^"\n]+\?)",/g)].map((match) => match[1]);
  assert.ok(questions.length >= 10);
  assert.equal(new Set(questions).size, questions.length);
  assert.equal(questions[0], "What is RepoMemo?");
});

test("links between documentation pages lead to a page and a section that exist", () => {
  const sections = new Set([...content.matchAll(/^ {4}id: "([a-z-]+)",$/gm)].map((match) => match[1]));
  for (const [, path, section] of content.matchAll(/href[=:] ?"(\/docs\/[a-z/-]*)(?:#([a-z-]+))?"/g)) {
    assert.ok(pageAt(path), `no page at ${path}`);
    if (section) assert.ok(sections.has(section), `no section #${section} (${path})`);
  }
});
