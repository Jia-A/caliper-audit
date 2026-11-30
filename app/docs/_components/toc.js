"use client";
// "On this page": the page's h2/h3, collected at build time (rehype-docs) and rendered on the
// server. In the browser it only marks the heading being read, via IntersectionObserver.
import { useEffect, useState } from "react";

export default function Toc({ items }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const headings = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!headings.length || !("IntersectionObserver" in window)) return;
    const visible = new Set();
    // A heading counts as "being read" while it's in the top third of the window, under the header.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
        const first = headings.find((h) => visible.has(h.id));
        if (first) return setActive(first.id);
        // Between headings: the last one above the reading line.
        const above = headings.filter((h) => h.getBoundingClientRect().top < 80);
        setActive(above.length ? above[above.length - 1].id : null);
      },
      { rootMargin: "-64px 0px -66% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="toc">
      <p className="toc-title">On this page</p>
      <ul>
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "sub" : undefined}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>{item.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
