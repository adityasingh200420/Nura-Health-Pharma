import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { areaBySlug, type Product } from "@/content/products";
import ProductPack from "./ProductPack";

export default function ProductCard({ product }: { product: Product }) {
  const area = areaBySlug[product.area];
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div
        className="relative px-6 pt-10 pb-2"
        style={{ background: `linear-gradient(160deg, ${area.color}14 0%, ${area.color}05 60%, transparent 100%)` }}
      >
        <span
          className="absolute top-4 left-4 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-white"
          style={{ background: area.color }}
        >
          {area.name}
        </span>
        <ProductPack product={product} className="mx-auto max-w-[220px] transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col p-5 pt-3">
        <h3 className="font-display text-lg leading-tight font-bold text-brand-red">{product.name}</h3>
        <p className="mt-0.5 text-xs font-medium text-muted">
          {product.form} · {product.pack}
        </p>
        <p className="mt-1.5 line-clamp-2 text-sm text-brand-ink/80">{product.composition}</p>
        <p className="mt-2 text-sm font-semibold text-brand-blue">{product.indications}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-4 font-display text-sm font-semibold text-brand-navy">
          View details
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
