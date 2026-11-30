// The frame around every docs page (rehype-docs wraps each .mdx page in it): sidebar, breadcrumbs,
// the page, "Edit this page on GitHub", prev/next, and "On this page". Everything comes from
// lib/docs-nav.js and the page's own headings; only the drawer and the TOC highlight run in the browser.
import { DOCS_REPO, docsSourcePath, findDocsPage } from "../../../lib/docs-nav.js";
import Sidebar from "./sidebar.js";
import SidebarDrawer from "./sidebar-drawer.js";
import Toc from "./toc.js";

export default function DocsPage({ href, toc, children }) {
  const found = findDocsPage(href);
  if (!found) throw new Error(`${href} has a page.mdx but isn't listed in lib/docs-nav.js`);
  const { page, section, prev, next } = found;
  const items = JSON.parse(toc);

  return (
    <div className="docs-grid">
      <SidebarDrawer current={page.title}>
        <Sidebar current={href} />
      </SidebarDrawer>

      <main id="content" className="docs-main" tabIndex={-1}>
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li><a href="/docs">Docs</a></li>
            {section.href !== page.href && <li><a href={section.href}>{section.title}</a></li>}
            <li><span aria-current="page">{page.title}</span></li>
          </ol>
        </nav>

        <article className="docs-body">{children}</article>

        <p className="docs-edit">
          <a href={`${DOCS_REPO}/${docsSourcePath(href)}`}>Edit this page on GitHub</a>
        </p>

        <nav aria-label="Previous and next page" className="pager">
          {prev ? (
            <a className="prev" href={prev.href}><span>Previous</span>{prev.title}</a>
          ) : <span />}
          {next && (
            <a className="next" href={next.href}><span>Next</span>{next.title}</a>
          )}
        </nav>
      </main>

      <div className="docs-toc">{items.length > 0 && <Toc items={items} />}</div>
    </div>
  );
}
