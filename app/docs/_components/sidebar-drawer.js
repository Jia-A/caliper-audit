"use client";
// Phones and narrow windows: the sidebar becomes a drawer behind a "Menu" button. Wide screens
// never see the button, and the sidebar is a plain sticky column (CSS only). While the drawer is
// open: Escape or the scrim closes it, Tab stays inside it, and focus returns to the button.
import { useEffect, useRef, useState } from "react";

export default function SidebarDrawer({ current, children }) {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("docs-drawer-open");
    const links = () => [...panel.current.querySelectorAll("a, button")];
    (panel.current.querySelector('[aria-current="page"]') ?? links()[0])?.focus();

    function onKey(e) {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const all = links();
      const first = all[0];
      const last = all[all.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    function close() {
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.classList.remove("docs-drawer-open");
    };
  }, [open]);

  return (
    <div className="docs-side" data-open={open || undefined}>
      <button
        ref={button}
        type="button"
        className="docs-menu"
        aria-expanded={open}
        aria-controls="docs-sidebar"
        onClick={() => setOpen(true)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        <span>Menu</span>
        <span className="docs-menu-current">{current}</span>
      </button>
      <div className="docs-scrim" onClick={() => { setOpen(false); button.current?.focus(); }} aria-hidden="true" />
      <div id="docs-sidebar" ref={panel} className="docs-sidebar" role={open ? "dialog" : undefined} aria-modal={open || undefined} aria-label={open ? "Docs menu" : undefined}>
        {open && (
          <button type="button" className="docs-close" onClick={() => { setOpen(false); button.current?.focus(); }}>
            Close
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
