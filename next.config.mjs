import { fileURLToPath } from "node:url";
import createMDX from "@next/mdx";

// Plugins are given by name or absolute path (not as functions) so Turbopack can pass them on.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["rehype-slug", fileURLToPath(new URL("./lib/mdx/rehype-docs.mjs", import.meta.url))],
  },
});

/** @type {import('next').NextConfig} */
export default withMDX({
  pageExtensions: ["js", "jsx", "md", "mdx"],
});
