"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export type VisualAidItem = { slug: string; name: string; tagline?: string; src: string; color: string; area: string };

/** Swipeable strip of visual aid slides that bleeds off the right edge on wide screens. */
export default function VisualAidCarousel({ items }: { items: VisualAidItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div className="relative">
      <div className="mx-auto mb-6 flex max-w-7xl justify-end gap-2 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Previous slides"
          className="grid size-11 place-items-center rounded-full border border-brand-line bg-white text-brand-navy shadow-card transition-colors hover:bg-brand-navy hover:text-white"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Next slides"
          className="grid size-11 place-items-center rounded-full border border-brand-line bg-white text-brand-navy shadow-card transition-colors hover:bg-brand-navy hover:text-white"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pr-5 pb-6 pl-[max(1.25rem,calc((100vw-80rem)/2+2rem))] [scrollbar-width:none] sm:pr-8 [&::-webkit-scrollbar]:hidden"
        style={{ scrollPaddingLeft: "max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))" }}
      >
        {items.map((item) => (
          <Link
            key={item.src}
            href={`/products/${item.slug}`}
            className="group w-[86%] shrink-0 snap-start sm:w-[62%] lg:w-[44%]"
          >
            <div className="relative aspect-[900/666] overflow-hidden rounded-2xl bg-brand-mist shadow-card ring-1 ring-brand-line transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lift">
              <Image
                src={item.src}
                alt={`${item.name} visual aid`}
                fill
                sizes="(min-width: 1024px) 44vw, (min-width: 640px) 62vw, 86vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4 px-1">
              <div>
                <p className="text-xs font-semibold" style={{ color: item.color }}>
                  {item.area}
                </p>
                <h3 className="font-display text-lg font-bold text-brand-navy group-hover:text-brand-red">{item.name}</h3>
                {item.tagline && <p className="text-sm text-muted">{item.tagline}</p>}
              </div>
              <ArrowRight aria-hidden className="mt-5 size-5 shrink-0 text-brand-navy transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
