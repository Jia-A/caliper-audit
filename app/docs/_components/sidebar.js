// The docs sidebar, from lib/docs-nav.js. Server-rendered; the current page has aria-current.
import { DOCS_NAV, DOCS_VERSION } from "../../../lib/docs-nav.js";

export default function Sidebar({ current }) {
  return (
    <nav aria-label="Docs" className="docs-nav">
      <p className="docs-version">Docs for {DOCS_VERSION}</p>
      {DOCS_NAV.map((section, i) => (
        <div key={section.href} className="docs-nav-section">
          <p className="docs-nav-title" id={`docs-nav-${i}`}>{section.title}</p>
          <ul aria-labelledby={`docs-nav-${i}`}>
            {section.pages.map((page) => (
              <li key={page.href}>
                <a href={page.href} aria-current={page.href === current ? "page" : undefined}>{page.title}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
