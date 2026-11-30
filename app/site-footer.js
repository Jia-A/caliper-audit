// The footer, shared by the landing page and the docs. Styles in site.css.
const GITHUB = "https://github.com/Jia-A/caliper";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span className="brand">Caliper</span>
        <a href="/docs">Docs</a>
        <a href={GITHUB}>GitHub</a>
        <a href="https://www.npmjs.com/package/caliper-ai">npm caliper-ai</a>
        <a href="https://www.npmjs.com/package/caliper-timings">npm caliper-timings</a>
        <span className="mono">Measured Nov 14, 2026</span>
        <span className="fine">Not affiliated with Google or Lighthouse.</span>
      </div>
    </footer>
  );
}
