import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import createMDX from "@next/mdx";

// Plugins are given by name or absolute path (not as functions) so Turbopack can pass them on.
const rehypeDocs = fileURLToPath(new URL("./lib/mdx/rehype-docs.mjs", import.meta.url));
// The build cache keys compiled .mdx on the loader's options, not on the plugin's code: a hash of
// the plugin in its options makes a plugin change recompile every page (also on Vercel, which
// keeps .next/cache between builds). The plugin ignores it.
const rev = createHash("sha256").update(readFileSync(rehypeDocs)).digest("hex").slice(0, 12);

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["rehype-slug", [rehypeDocs, { rev }]],
  },
});

/** @type {import('next').NextConfig} */
export default withMDX({
  pageExtensions: ["js", "jsx", "md", "mdx"],
});
