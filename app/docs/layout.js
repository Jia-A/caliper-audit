// /docs: the site header and footer around the docs. The three columns (sidebar, page, "On this
// page") are drawn by <DocsPage>, which rehype-docs wraps around every .mdx page: a layout isn't
// given the URL, and the page is, so the active link is known while rendering, with no client code.
import "./docs.css";
import SiteFooter from "../site-footer.js";
import SiteHeader from "../site-header.js";

export const metadata = {
  title: { template: "%s · Caliper docs", default: "Caliper docs" },
};

export default function DocsLayout({ children }) {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <SiteHeader current="docs" />
      <div className="docs">{children}</div>
      <SiteFooter />
    </>
  );
}
