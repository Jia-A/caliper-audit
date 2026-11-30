@AGENTS.md

# CLAUDE.md

<!-- For Claude Code sessions in this repo. Keep it under 150 lines; facts that reading the code
     won't easily give you. Human-facing detail (limits, env table, how to audit) is in README.md. -->

## What this is

Marketing + docs site for Caliper (npm: `caliper-ai`, `caliper-timings`). Live at https://caliper-audit.vercel.app.
The tool itself lives in another repo: github.com/Jia-A/caliper. This repo only describes and demos it.

## Commands

- `npm run dev`: dev server on :3000 (Turbopack).
- `npm run build`: production build. It fails if a docs `page.mdx` isn't listed in `lib/docs-nav.js`.
- `npm test`: `node --test test/*.test.mjs` (16 tests, `lib/chat.js` against fake model + fake Upstash, no network).
- `npm start`: serves the build. Local chat: `MODEL_PROVIDER=fake npm run build && npm start`.
- There is **no lint, typecheck or format script**. Don't invent one; don't add one without asking.
- **Before every commit: `npm run build` and `npm test` must both pass.**

## Stack

- Next.js 16.4 (`next@^16.2.6`), React 19, Turbopack for dev and build.
- App Router only (`app/`); no `pages/` dir, no `src/`.
- Plain JavaScript (ESM, `"type": "module"`), not TypeScript; JSDoc + `// @ts-check` where types help.
- Styling: plain global CSS files with custom properties; no Tailwind, no CSS modules, no UI library.
- MDX: `@next/mdx` + `remark-gfm`, `rehype-slug` and our own `lib/mdx/rehype-docs.mjs` (shiki at build time).
- Landing-page motion: GSAP, Lenis, Motion, pinned to exact versions.
- Deploy: Vercel (git integration); Upstash Redis via Vercel's integration for rate limits.

## Layout

```
app/                     routes + all UI components (no separate components/ dir)
  page.js, landing.css   / landing page; its numbers live in app/quill-data.js
  demo/                  /demo, the streaming chat that Caliper measures
  report/                /report, the Quill report in the site's frame
  api/chat/              POST /api/chat (thin wrapper around lib/chat.js)
  %5F_caliper/           GET /__caliper/timings/:id (%5F = encoded "_")
  docs/                  /docs: layout.js, docs.css, one folder per page with page.mdx
  docs/_components/      DocsPage frame, Sidebar, Toc, Callout, CodeBlock, SequenceDiagram
  theme.css, site.css    colour tokens (dark + light) and shared header/footer CSS
lib/                     server-side logic: chat, limits, model, ratelimit, store, docs-nav
lib/mdx/                 rehype-docs.mjs, the build-time MDX transform
public/                  report HTML, docs screenshots (webp), landing shots
test/                    node:test suite for lib/chat.js
mdx-components.js        components .mdx pages may use without importing (required by @next/mdx)
```

## How to add a docs page

1. Create `app/docs/<section>/<slug>/page.mdx`. Its URL is the folder path (`/docs/<section>/<slug>`).
2. Start it with `export const metadata = { title: "…" };` and then one `# Title` h1.
3. Add one `{ title, href }` line to `DOCS_NAV` in `lib/docs-nav.js`, where it should appear. This
   feeds the sidebar, breadcrumbs and prev/next. If you skip it, the build throws.
4. Use `##` / `###` for sections: every h2/h3 becomes an "On this page" entry (ids from rehype-slug).
5. Notes and warnings go in `<Callout>` (`type="note"` default, or `"warning"`, optional `title`).
   Leave a blank line after the opening tag and before the closing tag, or the Markdown inside won't parse.
6. No imports or wrapper needed: rehype-docs wraps the page in `<DocsPage>`. Components available
   are those in `mdx-components.js`.
7. Code fences: only `sh`, `js`, `jsonc` are highlighted (`LANGS` in `lib/mdx/rehype-docs.mjs`);
   other languages render as plain text. Adding a language there is allowed.
8. Images go in `public/docs/`, as webp, one light and one dark version.
9. Run `npm run build` and check the page shows up as `○` (static) in the route list.

## Rules (must follow)

**Design is frozen.**
- No new colours, fonts or UI libraries. Colours come only from the tokens in `app/theme.css`
  (dark + light). Fonts are the system stacks already used (`system-ui`, `ui-monospace`).
- Reuse what exists: `app/site-header.js`, `app/site-footer.js`, `app/site.css`, `app/docs/docs.css`,
  `app/docs/_components/*`, `app/theme-toggle.js`, `app/copy-button.js`.
- Don't change `/` (`app/page.js`, `landing.css`, `*-fx.js`, `feature-*.js`), `/demo` or `/report`
  unless the task says so.

**Content is sourced, never invented.**
- Docs content comes from the tool repo's READMEs/docs (github.com/Jia-A/caliper). Don't invent
  claims, flags, APIs or numbers. If the source doesn't say it, the docs don't say it.
- Every measured number keeps its date and version/environment label (e.g. "Node 22.22, Apple M2").
- Landing-page numbers: change `app/quill-data.js` first, never inline in components.
- When the documented tool version changes, update `DOCS_VERSION` in `lib/docs-nav.js`.

**Performance.**
- Pages are static (`○`). Only `/api/chat`, `/__caliper/timings/[id]` and the docs 404 catch-all are dynamic.
- Server components by default. `"use client"` only where the browser must act. The current client
  components are: `cursor-fx`, `scroll-fx`, `feature-cards`, `feature-panel`, `copy-button`,
  `theme-toggle` (in `app/`), `demo/chat`, `report/report-view`, `report/report-frame`,
  `docs/_components/toc`, `docs/_components/sidebar-drawer`. Don't add to this list without a reason.
- Build-time work (highlighting, TOC) stays in rehype-docs, never in the browser.
- Lighthouse mobile ≥ 95 on docs pages; the landing page score must not drop. Check before merging
  any visual change (not every commit): `npm run build && npm start`, then
  `npx lighthouse http://localhost:3000/<path> --form-factor=mobile` for `/` and the docs pages touched.

**Accessibility.**
- Semantic landmarks: `<nav aria-label="…">` for each nav, one `<main id="content">`, the skip link.
- `aria-current="page"` on the current link (header, sidebar, breadcrumbs); `"location"` in the TOC.
- Everything works by keyboard (drawer: Escape closes, focus trapped, focus returns to the button).
- Motion only under `prefers-reduced-motion: no-preference`; reduced motion means none.

**Code and process.**
- Stay in plain JavaScript; don't convert files to TypeScript. Add JSDoc types where useful.
- No new dependency without asking.
- Work on a branch with small, focused commits (`Docs: …`, `Header: …` style subjects).
- Never push to `main`, merge, or deploy to production without asking.

## Gotchas

- `AGENTS.md` is generated by `next dev` on purpose (Next.js 16.3+): it points agents to the
  version-matched docs in `node_modules/next/dist/docs/`. It's committed; never delete it, and
  commit it if `next dev` changes it.
- MDX plugins in `next.config.mjs` are passed as names/paths, not functions, so Turbopack can
  serialise them. Keep it that way.
- The `.mdx` build cache doesn't notice plugin code changes by itself; `next.config.mjs` hashes
  `rehype-docs.mjs` into its options (`rev`) so every page rebuilds when it changes, also on Vercel.
- rehype-docs gets the page's href from its file path and throws for an `.mdx` outside `app/docs/`.
- An `app/` folder starting with `_` is private in the App Router, hence `app/%5F_caliper/`.
  Without `CALIPER_TOKEN`, that route answers 404 on purpose.
- Env vars (see README table): `MODEL_PROVIDER=fake` needs no key. Without Upstash vars, rate limits
  are kept in memory. Never expose `MODEL_API_KEY` or any secret through a `NEXT_PUBLIC_` var.
- `caliper-demo.vercel.app` → this site is a 307 set in Vercel's domain settings, not in code.
- "Edit this page on GitHub" links point at `main` of github.com/Jia-A/caliper-audit (`DOCS_REPO`).
- The theme is set before first paint by an inline script in `app/layout.js` (`localStorage`
  key `caliper-theme`); `<html>` has `suppressHydrationWarning` for that reason.
- A build warning about a `package-lock.json` outside the repo (Turbopack root) is machine-local
  and harmless.
