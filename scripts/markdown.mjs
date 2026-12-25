// A built page's content as Markdown, for AI engines. It knows the site's own pieces (cards, tables, steps,
// commands) and leaves out what is only drawn or only for moving around.
import { parse } from "node-html-parser";

// Drawings and their made-up content, navigation and controls.
const DROP = "[data-nosnippet], [aria-hidden], nav, button, input, label.drop, [role=status]";

const BLOCK = new Set(["address", "article", "blockquote", "dd", "details", "div", "dl", "dt", "figcaption", "figure", "footer", "h1", "h2", "h3", "h4", "header", "li", "main", "ol", "p", "pre", "section", "summary", "table", "tbody", "thead", "tr", "ul"]);

export function toMarkdown(html, url) {
  const root = parse(html, { blockTextElements: {} });
  const main = root.querySelector("main");
  if (!main) throw new Error(`${url} has no <main>`);
  // A tick or a dash in a table says yes or no only as a picture.
  for (const icon of main.querySelectorAll("svg[aria-label]")) icon.replaceWith(icon.getAttribute("aria-label"));
  for (const element of main.querySelectorAll(`${DROP}, svg`)) element.remove();

  const inline = (node) => children(node).replace(/\s+/g, " ").trim();
  const children = (node) => node.childNodes.map(convert).join("");
  const join = (...parts) => parts.filter(Boolean).join(": ");

  function table(node) {
    const rows = node.querySelectorAll("tr").map((row) => `| ${row.querySelectorAll("th, td").map((cell) => inline(cell).replaceAll("|", "\\|")).join(" | ")} |`);
    rows.splice(1, 0, `|${" --- |".repeat(node.querySelector("tr").querySelectorAll("th, td").length)}`);
    return `\n\n${rows.join("\n")}\n\n`;
  }

  function list(node, ordered) {
    const items = node.childNodes
      .filter((child) => child.rawTagName === "li")
      .map((item, index) => {
        const mark = ordered ? `${index + 1}. ` : "- ";
        // A card, a link row or a box of a diagram: its name, then what is said about it.
        const inner = item.querySelector(":scope > a, :scope > div") ?? item;
        const name = inner.querySelector(":scope > strong");
        const note = inner.querySelector(":scope > span, :scope > code");
        if (name && note) {
          const title = inner.rawTagName === "a" ? `[${inline(name)}](${inner.getAttribute("href")})` : inline(name);
          return mark + join(title, inline(note), item.querySelector(":scope > small") && inline(item.querySelector(":scope > small")));
        }
        // A measured time.
        const value = item.querySelector(":scope > strong");
        if (value && item.querySelector(":scope > small")) return mark + join(inline(item.querySelector(":scope > span")), `${inline(value)} (${inline(item.querySelector(":scope > small"))})`);
        return mark + children(item).trim().replace(/\n{2,}/g, "\n\n").replace(/\n/g, `\n${" ".repeat(mark.length)}`);
      });
    return `\n\n${items.join("\n")}\n\n`;
  }

  function convert(node) {
    if (node.nodeType === 3) return node.text.replace(/\s+/g, " ");
    if (node.nodeType !== 1) return "";
    const tag = node.rawTagName?.toLowerCase();
    if (!tag) return children(node);
    if (tag === "h1") return `\n\n# ${inline(node)}\n\n`;
    if (tag === "h2") return `\n\n## ${inline(node)}\n\n`;
    // A step's heading sits inside a list, where a Markdown heading reads badly.
    if (tag === "h3") return node.closest("li") ? `\n\n**${inline(node)}**\n\n` : `\n\n### ${inline(node)}\n\n`;
    if (tag === "pre") return `\n\n\`\`\`\n${node.text.replace(/\n$/, "")}\n\`\`\`\n\n`;
    if (tag === "code") return `\`${node.text}\``;
    if (tag === "b" || tag === "strong") return `**${inline(node)}**`;
    if (tag === "i") return `*${inline(node)}*`;
    if (tag === "br") return " ";
    if (tag === "a") return `[${inline(node)}](${node.getAttribute("href")})`;
    if (tag === "table") return table(node);
    if (tag === "ul" || tag === "ol") return list(node, tag === "ol");
    if (tag === "summary") return `\n\n### ${inline(node)}\n\n`;
    if (tag === "dl") return `\n\n${node.childNodes.filter((child) => child.nodeType === 1).map((entry) => `- ${join(inline(entry.querySelector("dt")), [...entry.querySelector("dd").childNodes].map(inline).join(" "))}`).join("\n")}\n\n`;
    const content = children(node);
    return BLOCK.has(tag) ? `\n\n${content.trim()}\n\n` : content;
  }

  // Addresses are whole, so the text still leads somewhere once it is read elsewhere.
  for (const link of main.querySelectorAll("a[href]")) link.setAttribute("href", new URL(link.getAttribute("href"), url).href);
  // Two links side by side are two buttons on the page, not one run of text.
  return `${convert(main).replace(/\)\[/g, ") [").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}
