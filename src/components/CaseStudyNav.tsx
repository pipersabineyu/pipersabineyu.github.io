"use client";

import { useEffect, useState } from "react";

export type CaseStudyNavItem = { id: string; label: string };

export function CaseStudyNav({ items }: { items: CaseStudyNavItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    if (items.length === 0) return;
    const handler = () => {
      const threshold = (document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0) + 24;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Case study sections"
      className="hidden flex-col gap-3.5 lg:flex"
    >
      {items.map((item) => (
        <a
          key={item.id}
          aria-current={activeId === item.id ? "location" : undefined}
          href={`#${item.id}`}
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById(item.id)
              ?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                block: "start",
              });
          }}
          className={`font-grotesk text-[11px] uppercase tracking-[0.14em] transition-colors ${
            activeId === item.id
              ? "text-foreground"
              : "text-subtle hover:text-muted"
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
