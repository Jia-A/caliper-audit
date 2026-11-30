// A rehype plugin for the docs' .mdx pages. Runs at build time, after rehype-slug, so nothing here
// ships to the browser:
//   - "On this page": every h2/h3 with its id, passed to <DocsPage>;
//   - the page: wrapped in <DocsPage href toc>, the href taken from the file's path
//     (app/docs/cli/flags/page.mdx → /docs/cli/flags), so a page needs no boilerplate.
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
  return function transform(tree, file) {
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
