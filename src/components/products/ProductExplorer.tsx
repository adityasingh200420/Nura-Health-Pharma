"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { dosageForms, products, therapyAreas, type DosageForm, type TherapyAreaSlug } from "@/content/products";
import AreaIcon from "@/components/ui/AreaIcon";
import { cn } from "@/lib/cn";

/**
 * Search + filters for the catalogue. Cards are server-rendered and passed in by slug;
 * this component only decides which ones are visible.
 */
export default function ProductExplorer({ cards }: { cards: Record<string, React.ReactNode> }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<TherapyAreaSlug | "all">("all");
  const [form, setForm] = useState<DosageForm | "all">("all");

  const q = query.trim().toLowerCase();
  const filtering = q !== "" || area !== "all" || form !== "all";

  const visible = useMemo(
    () =>
      new Set(
        products
          .filter((p) => (area === "all" || p.area === area) && (form === "all" || p.form === form))
          .filter((p) => !q || `${p.name} ${p.composition} ${p.indications}`.toLowerCase().includes(q))
          .map((p) => p.slug),
      ),
    [q, area, form],
  );

  const reset = () => {
    setQuery("");
    setArea("all");
    setForm("all");
  };

  return (
    <div>
      <div className="sticky top-[76px] z-30 -mx-5 border-b border-brand-line bg-white/95 px-5 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5 sm:shadow-card">
        <div className="flex flex-col gap-3">
          <div className="flex gap-3">
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by brand, molecule or condition"
                className="w-full rounded-full border border-brand-line bg-brand-mist/50 py-2.5 pr-4 pl-11 text-sm outline-none transition focus:border-brand-blue focus:bg-white"
              />
            </label>
            <label className="shrink-0">
              <span className="sr-only">Dosage form</span>
              <select
                value={form}
                onChange={(e) => setForm(e.target.value as DosageForm | "all")}
                className="h-full rounded-full border border-brand-line bg-white px-4 text-sm text-brand-ink outline-none focus:border-brand-blue"
              >
                <option value="all">All forms</option>
                {dosageForms.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            <Chip active={area === "all"} onClick={() => setArea("all")}>
              All areas
            </Chip>
            {therapyAreas.map((a) => (
              <Chip key={a.slug} active={area === a.slug} color={a.color} onClick={() => setArea(a.slug)}>
                <AreaIcon icon={a.icon} className="size-3.5" /> {a.name}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      {filtering ? (
        <div className="mt-10">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted" aria-live="polite">
              {visible.size} {visible.size === 1 ? "product" : "products"} found
            </p>
            <button onClick={reset} className="flex items-center gap-1 text-sm font-semibold text-brand-navy hover:text-brand-red">
              <X aria-hidden className="size-4" /> Clear filters
            </button>
          </div>
          {visible.size === 0 ? (
            <div className="rounded-2xl border border-dashed border-brand-line p-12 text-center text-muted">
              No products match. Try another name or molecule.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {products.filter((p) => visible.has(p.slug)).map((p) => (
                <div key={p.slug}>{cards[p.slug]}</div>
              ))}
            </div>
          )}
        </div>
      ) : (
        therapyAreas.map((a) => {
          const items = products.filter((p) => p.area === a.slug);
          return (
            <section key={a.slug} id={a.slug} aria-labelledby={`h-${a.slug}`} className="scroll-mt-48 pt-14">
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-brand-line pb-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl text-white" style={{ background: a.color }}>
                    <AreaIcon icon={a.icon} className="size-5" />
                  </span>
                  <div>
                    <h2 id={`h-${a.slug}`} className="text-2xl font-bold text-brand-navy">
                      {a.name}
                    </h2>
                    <p className="text-sm text-muted">{a.summary}</p>
                  </div>
                </div>
                <span className="hidden shrink-0 font-display text-sm font-semibold sm:block" style={{ color: a.color }}>
                  {items.length} products
                </span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {items.map((p) => (
                  <div key={p.slug}>{cards[p.slug]}</div>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}

function Chip({
  active,
  color,
  onClick,
  children,
}: {
  active: boolean;
  color?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
        active ? "border-transparent text-white" : "border-brand-line bg-white text-brand-ink hover:border-brand-navy/40",
      )}
      style={active ? { background: color ?? "var(--color-brand-navy)" } : undefined}
    >
      {children}
    </button>
  );
}
