// @ts-check
// The docs' one list of sections and pages. The sidebar, the breadcrumbs and prev/next all read
// it. To add a page: write app/docs/<path>/page.mdx and add one line here, where it should appear.

/** @typedef {{ title: string, href: string }} DocsPage */
/** @typedef {{ title: string, href: string, pages: DocsPage[] }} DocsSection */

/** @type {DocsSection[]} */
export const DOCS_NAV = [
  {
    title: "Getting started",
    href: "/docs",
    pages: [
      { title: "Introduction", href: "/docs" },
      { title: "Install", href: "/docs/install" },
      { title: "Your first audit", href: "/docs/first-audit" },
      { title: "Reading the report", href: "/docs/reading-the-report" },
    ],
  },
  {
    title: "caliper-ai (CLI)",
    href: "/docs/cli",
    pages: [
      { title: "Commands", href: "/docs/cli" },
      { title: "Flags reference", href: "/docs/cli/flags" },
      { title: "Chat-style pages", href: "/docs/cli/chat-style-pages" },
      { title: "Upload, then analyse", href: "/docs/cli/upload" },
      { title: "Icon-only buttons", href: "/docs/cli/icon-only-buttons" },
      { title: "When a button doesn't appear", href: "/docs/cli/missing-button" },
      { title: "Marked visit", href: "/docs/cli/marked-visit" },
      { title: "What gets measured", href: "/docs/cli/what-gets-measured" },
      { title: "Checks", href: "/docs/cli/checks" },
      { title: "Fingerprint", href: "/docs/cli/fingerprint" },
      { title: "Pre-Flight Time", href: "/docs/cli/pre-flight" },
      { title: "Ghost Tokens", href: "/docs/cli/ghost-tokens" },
      { title: "Known limits", href: "/docs/cli/known-limits" },
      { title: "Upgrading", href: "/docs/cli/upgrading" },
    ],
  },
  {
    title: "caliper-timings",
    href: "/docs/timings",
    pages: [
      { title: "Overview", href: "/docs/timings" },
      { title: "Privacy", href: "/docs/timings/privacy" },
      { title: "Install and token setup", href: "/docs/timings/install" },
      { title: "Node (node:http)", href: "/docs/timings/node" },
      { title: "Fetch (Request/Response)", href: "/docs/timings/fetch" },
      { title: "Cloudflare Workers", href: "/docs/timings/cloudflare-workers" },
      { title: "Serverless (Upstash Redis)", href: "/docs/timings/serverless" },
      { title: "AI SDK", href: "/docs/timings/ai-sdk" },
      { title: "Next.js App Router (and Vercel)", href: "/docs/timings/nextjs" },
      { title: "Auto-marks", href: "/docs/timings/auto-marks" },
      { title: "AI bindings and aiCall", href: "/docs/timings/ai-calls" },
      { title: "Client disconnect", href: "/docs/timings/client-disconnect" },
      { title: "Core API", href: "/docs/timings/core-api" },
      { title: "Measured cost", href: "/docs/timings/measured-cost" },
      { title: "Tested on", href: "/docs/timings/tested-on" },
      { title: "Known limits", href: "/docs/timings/known-limits" },
    ],
  },
];

/** Shown at the top of the sidebar. */
export const DOCS_VERSION = "0.7.x";

/** Where each page's source lives, for "Edit this page on GitHub". */
export const DOCS_REPO = "https://github.com/Jia-A/caliper-audit/blob/main";

/** Every page in reading order, with its section. */
export const DOCS_PAGES = DOCS_NAV.flatMap((section) => section.pages.map((page) => ({ ...page, section })));

/**
 * The page at `href`, its section, and the pages before and after it in reading order.
 * @param {string} href
 */
export function findDocsPage(href) {
  const index = DOCS_PAGES.findIndex((p) => p.href === href);
  if (index === -1) return null;
  return {
    page: DOCS_PAGES[index],
    section: DOCS_PAGES[index].section,
    prev: DOCS_PAGES[index - 1] ?? null,
    next: DOCS_PAGES[index + 1] ?? null,
  };
}

/**
 * The repo path of a page's .mdx file.
 * @param {string} href
 */
export function docsSourcePath(href) {
  return `app${href}/page.mdx`;
}
