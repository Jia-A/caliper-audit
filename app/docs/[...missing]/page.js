// Any /docs/... URL that has no page.mdx: a real 404, drawn inside the docs layout.
import { notFound } from "next/navigation";

export default function MissingDocsPage() {
  notFound();
}
