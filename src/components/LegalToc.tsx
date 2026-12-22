"use client";
import { useEffect, useState } from "react";

export function LegalToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(v.target.id); },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [items]);
  return (
    <nav aria-label="En esta página" className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-auto rounded-[5px] bg-white p-5 shadow-[1px_1px_5px_rgba(0,0,0,0.08)]">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted">Contenido</p>
      <ol className="space-y-0.5 border-l-2 border-line">
        {items.map(({ id, label }) => {
          const on = id === active;
          return (
            <li key={id}>
              <a href={`#${id}`} aria-current={on ? "location" : undefined} className={`-ml-0.5 block border-l-2 py-1.5 pr-2 pl-3 text-sm leading-snug transition-colors ${on ? "border-brand font-bold text-brand-dark" : "border-transparent text-muted hover:text-navy"}`}>{label}</a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
