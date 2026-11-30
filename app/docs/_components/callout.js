// A note or warning box for limits and privacy notes. Usage in .mdx:
// <Callout type="warning">…</Callout>; type is "note" (the default) or "warning".
export default function Callout({ type = "note", title, children }) {
  const label = title ?? (type === "warning" ? "Warning" : "Note");
  return (
    <aside className={`callout ${type === "warning" ? "warning" : "note"}`} aria-label={label}>
      <p className="callout-title">{label}</p>
      {children}
    </aside>
  );
}
