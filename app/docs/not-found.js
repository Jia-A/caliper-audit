// The docs' 404 (HTTP status 404), inside the docs layout's header and footer.
import { DOCS_NAV } from "../../lib/docs-nav.js";

export const metadata = { title: "Page not found" };

export default function DocsNotFound() {
  return (
    <main id="content" className="docs-grid">
      <div className="docs-404 docs-body" style={{ gridColumn: "1 / -1" }}>
        <h1>This docs page doesn&apos;t exist</h1>
        <p>It may have moved. Start from one of the sections:</p>
        <ul>
          {DOCS_NAV.map((s) => (
            <li key={s.href}><a href={s.href}>{s.title}</a></li>
          ))}
        </ul>
      </div>
    </main>
  );
}
