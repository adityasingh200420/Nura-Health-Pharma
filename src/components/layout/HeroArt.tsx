import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import shield from "@/assets/brand/shield.png";
import { getProduct, type Product } from "@/content/products";
import ProductPack from "@/components/products/ProductPack";

/** Fanned packs for inner page heroes. */
export function PackFan({ slugs }: { slugs: [string, string, string] }) {
  const [a, b, c] = slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
  return (
    <div className="relative mx-auto h-60 max-w-md">
      <div aria-hidden className="absolute inset-x-8 inset-y-0 rounded-full bg-white/10 blur-2xl" />
      {a && (
        <div className="absolute bottom-0 left-[4%] w-[34%] -rotate-6">
          <ProductPack product={a} sizes="180px" />
        </div>
      )}
      {c && (
        <div className="absolute right-[4%] bottom-0 w-[34%] rotate-6">
          <ProductPack product={c} sizes="180px" />
        </div>
      )}
      {b && (
        <div className="absolute bottom-3 left-1/2 w-[38%] -translate-x-1/2">
          <ProductPack product={b} sizes="200px" />
        </div>
      )}
    </div>
  );
}

/** Shield mark in a glowing ring, optionally with a WHO-GMP badge. */
export function ShieldArt({ badge }: { badge?: boolean }) {
  return (
    <div className="relative mx-auto grid size-64 place-items-center">
      <div aria-hidden className="absolute inset-0 rounded-full border border-white/15" />
      <div aria-hidden className="absolute inset-6 rounded-full border border-dashed border-white/15" />
      <div aria-hidden className="absolute inset-10 rounded-full bg-white/10 blur-xl" />
      <Image src={shield} alt="" sizes="140px" className="relative w-32 drop-shadow-[0_10px_30px_rgba(245,194,26,0.35)]" />
      {badge && (
        <span className="absolute right-0 bottom-6 flex items-center gap-2 rounded-full bg-white px-4 py-2 font-display text-sm font-bold text-brand-navy shadow-lift">
          <ShieldCheck aria-hidden className="size-4 text-brand-red" /> WHO-GMP
        </span>
      )}
    </div>
  );
}

/** Big "25 years" emblem for the About hero. */
export function YearsBadge({ years }: { years: number }) {
  return (
    <div className="relative mx-auto grid size-72 place-items-center">
      <div aria-hidden className="absolute inset-0 rounded-full border border-white/15" />
      <div aria-hidden className="absolute inset-5 rounded-full border border-dashed border-brand-gold/40" />
      <div aria-hidden className="absolute inset-12 rounded-full bg-white/10 blur-xl" />
      <div className="relative text-center">
        <p className="bg-gradient-to-b from-brand-gold to-brand-orange bg-clip-text font-display text-8xl leading-none font-extrabold text-transparent">
          {years}
        </p>
        <p className="mt-2 font-display text-sm font-semibold tracking-[0.25em] text-white uppercase">Years of</p>
        <p className="font-display text-sm font-semibold tracking-[0.25em] text-white/70 uppercase">experience</p>
      </div>
      <Image src={shield} alt="" sizes="64px" className="absolute right-6 bottom-8 w-14 drop-shadow-lg" />
    </div>
  );
}
