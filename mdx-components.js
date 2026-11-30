// Components the docs' .mdx pages can use without importing them. @next/mdx requires this file.
import DocsPage from "./app/docs/_components/docs-page.js";

const components = { DocsPage };

export function useMDXComponents(inherited) {
  return { ...inherited, ...components };
}
