"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export type AreaPanel = { slug: string; name: string; color: string; count: number; content: React.ReactNode };

/** Tabbed product showcase; panels are server-rendered and switched on the client. */
export default function AreaTabs({ panels }: { panels: AreaPanel[] }) {
  const [active, setActive] = useState(panels[0]?.slug);
  return (
    <div>
      <div role="tablist" aria-label="Therapy areas" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {panels.map((p) => {
          const selected = p.slug === active;
          return (
            <button
              key={p.slug}
              role="tab"
              id={`tab-${p.slug}`}
              aria-selected={selected}
              aria-controls={`panel-${p.slug}`}
              onClick={() => setActive(p.slug)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 font-display text-sm font-semibold transition-all",
                selected ? "border-transparent text-white shadow-card" : "border-brand-line bg-white text-brand-ink hover:border-brand-navy/40",
              )}
              style={selected ? { background: p.color } : undefined}
            >
              {p.name}
              <span
                className={cn("rounded-full px-1.5 text-[0.7rem]", selected ? "bg-white/25" : "bg-brand-mist text-brand-navy")}
              >
                {p.count}
              </span>
            </button>
          );
        })}
      </div>
      {panels.map((p) => (
        <div
          key={p.slug}
          role="tabpanel"
          id={`panel-${p.slug}`}
          aria-labelledby={`tab-${p.slug}`}
          hidden={p.slug !== active}
          className="mt-8 animate-fade-up"
        >
          {p.content}
        </div>
      ))}
    </div>
  );
}
