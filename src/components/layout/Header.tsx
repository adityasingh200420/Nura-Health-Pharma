"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { products, productsInArea, therapyAreas } from "@/content/products";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import AreaIcon from "@/components/ui/AreaIcon";
import { cn } from "@/lib/cn";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-300",
        scrolled ? "border-brand-line shadow-card" : "border-transparent",
      )}
    >
      <Container className="flex h-[76px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              item.href === "/products" ? (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 font-display text-[0.92rem] font-medium transition-colors",
                      isActive(item.href) ? "text-brand-red" : "text-brand-ink hover:text-brand-navy",
                    )}
                  >
                    {item.label}
                    <ChevronDown aria-hidden className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                  </Link>
                  <MegaMenu />
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 font-display text-[0.92rem] font-medium transition-colors",
                      isActive(item.href) ? "text-brand-red" : "text-brand-ink hover:text-brand-navy",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 font-display text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-red-bright sm:flex"
          >
            <Phone aria-hidden className="size-4" /> Call us
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-brand-line text-brand-navy lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto border-t border-brand-line bg-white pb-16 lg:hidden"
      >
        <Container className="py-6">
          <ul className="divide-y divide-brand-line">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block py-4 font-display text-lg font-semibold",
                    isActive(item.href) ? "text-brand-red" : "text-brand-navy",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-8 mb-3">Therapy areas</p>
          <div className="grid gap-2">
            {therapyAreas.map((a) => (
              <Link
                key={a.slug}
                href={`/products#${a.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-brand-mist/70 px-4 py-3 text-sm font-medium text-brand-ink"
              >
                <span className="grid size-8 place-items-center rounded-lg text-white" style={{ background: a.color }}>
                  <AreaIcon icon={a.icon} className="size-4" />
                </span>
                {a.name}
              </Link>
            ))}
          </div>
          <a
            href={site.phoneHref}
            className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3.5 font-display font-semibold text-white"
          >
            <Phone aria-hidden className="size-4" /> {site.phone}
          </a>
        </Container>
      </div>
    </header>
  );
}

function MegaMenu() {
  return (
    <div className="invisible absolute top-full left-1/2 w-[min(980px,90vw)] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
      <div className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-lift">
        <div className="grid grid-cols-5 divide-x divide-brand-line">
          {therapyAreas.map((a) => (
            <div key={a.slug} className="p-5">
              <Link href={`/products#${a.slug}`} className="group/area mb-3 flex items-center gap-2">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg text-white" style={{ background: a.color }}>
                  <AreaIcon icon={a.icon} className="size-4" />
                </span>
                <span className="font-display text-sm leading-tight font-semibold text-brand-navy group-hover/area:text-brand-red">
                  {a.name}
                </span>
              </Link>
              <ul className="space-y-1.5">
                {productsInArea(a.slug).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}`} className="block text-[0.8rem] text-muted transition-colors hover:text-brand-red">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between bg-brand-mist px-6 py-3 text-xs">
          <span className="text-muted">{products.length} products · {site.quality}</span>
          <Link href="/products" className="font-semibold text-brand-navy hover:text-brand-red">
            View full catalogue →
          </Link>
        </div>
      </div>
    </div>
  );
}
