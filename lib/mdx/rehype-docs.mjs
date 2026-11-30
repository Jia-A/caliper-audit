// A rehype plugin for the docs' .mdx pages. Runs at build time, after rehype-slug, so nothing here
// ships to the browser:
//   - code blocks: highlighted with shiki (css-variables theme; docs.css maps the variables to
//     theme.css colours) and wrapped in <CodeBlock> for the language label and copy button;
//   - tables: wrapped in a box that scrolls sideways on narrow screens;
//   - "On this page": every h2/h3 with its id, passed to <DocsPage>;
//   - the page: wrapped in <DocsPage href toc>, the href taken from the file's path
//     (app/docs/cli/flags/page.mdx → /docs/cli/flags), so a page needs no boilerplate.
import { createCssVariablesTheme, createHighlighter } from "shiki";

const theme = createCssVariablesTheme({ name: "caliper", variablePrefix: "--shiki-", fontStyle: true });
const LANGS = ["sh", "js", "jsonc", "mermaid"];
let highlighter;
function getHighlighter() {
  highlighter ??= createHighlighter({ themes: [theme], langs: LANGS });
  return highlighter;
}

/** Visible text of a hast node. */
function text(node) {
  if (node.type === "text") return node.value;
  return (node.children ?? []).map(text).join("");
}

function attr(name, value) {
  return { type: "mdxJsxAttribute", name, value };
}

/** Calls fn(node, index, parent) for every element, depth first. */
function walk(node, fn, parent = null, index = 0) {
  if (node.type === "element") fn(node, index, parent);
  (node.children ?? []).forEach((child, i) => walk(child, fn, node, i));
}

function routeOf(filePath) {
  const m = String(filePath ?? "").replace(/\\/g, "/").match(/\/app(\/docs(?:\/.*)?)\/page\.mdx$/);
  if (!m) throw new Error(`rehype-docs: not a docs page: ${filePath}`);
  return m[1];
}

export default function rehypeDocs() {
  return async function transform(tree, file) {
    const hl = await getHighlighter();
    const replacements = [];

    walk(tree, (node, index, parent) => {
      // ```lang fences arrive as <pre><code class="language-lang">
      if (node.tagName === "pre" && node.children?.[0]?.tagName === "code") {
        const code = node.children[0];
        const cls = (code.properties?.className ?? []).find((c) => String(c).startsWith("language-"));
        const lang = cls ? String(cls).slice("language-".length) : "";
        const source = text(code).replace(/\n$/, "");
        const known = LANGS.includes(lang);
        const pre = hl.codeToHast(source, { lang: known ? lang : "text", theme: "caliper" }).children[0];
        replacements.push([parent, index, {
          type: "mdxJsxFlowElement",
          name: "CodeBlock",
          attributes: [attr("lang", lang || "text"), attr("code", source)],
          children: [pre],
        }]);
      }
      if (node.tagName === "table") {
        // Inline code in a cell: each word in a no-wrap span, so `--measure-selector` breaks only
        // at spaces, never after a hyphen. The text itself is unchanged.
        walk(node, (code) => {
          if (code.tagName !== "code" || code.children?.length !== 1 || code.children[0].type !== "text") return;
          code.children = code.children[0].value.split(/( +)/).filter(Boolean).map((part) =>
            part.trim() ? { type: "element", tagName: "span", properties: { className: ["nw"] }, children: [{ type: "text", value: part }] } : { type: "text", value: part });
        });
        replacements.push([parent, index, {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrap"], tabIndex: 0 },
          children: [node],
        }]);
      }
    });
    for (const [parent, index, replacement] of replacements) parent.children[index] = replacement;

    const toc = [];
    walk(tree, (node) => {
      if ((node.tagName === "h2" || node.tagName === "h3") && node.properties?.id) {
        toc.push({ id: String(node.properties.id), title: text(node).trim(), depth: node.tagName === "h2" ? 2 : 3 });
      }
    });

    // Keep `export const metadata` (mdxjsEsm) at the top level; wrap everything else.
    const esm = tree.children.filter((n) => n.type === "mdxjsEsm");
    const body = tree.children.filter((n) => n.type !== "mdxjsEsm");
    tree.children = [
      ...esm,
      {
        type: "mdxJsxFlowElement",
        name: "DocsPage",
        attributes: [attr("href", routeOf(file.path)), attr("toc", JSON.stringify(toc))],
        children: body,
      },
    ];
  };
}
