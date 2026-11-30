// Components the docs' .mdx pages can use without importing them. @next/mdx requires this file.
import Callout from "./app/docs/_components/callout.js";
import CodeBlock from "./app/docs/_components/code-block.js";
import DocsPage from "./app/docs/_components/docs-page.js";
import SequenceDiagram from "./app/docs/_components/sequence-diagram.js";

const components = { Callout, CodeBlock, DocsPage, SequenceDiagram };

export function useMDXComponents(inherited) {
  return { ...inherited, ...components };
}
