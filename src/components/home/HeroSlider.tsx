"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type HeroSlide = {
  key: string;
  label: string;
  content: React.ReactNode;
  visual: React.ReactNode;
};

const INTERVAL = 7000;

/** Fading hero carousel. Slide markup is rendered on the server and passed in. */
export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || reduced.current) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, go]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative"
    >
      <div className="grid">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.key}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 lg:grid-cols-[1.05fr_1fr]",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <div className={cn("transition-all duration-700", active ? "translate-y-0" : "translate-y-4")}>{s.content}</div>
              <div className={cn("transition-all delay-100 duration-700", active ? "scale-100" : "scale-95")}>{s.visual}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center gap-4 lg:mt-4">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="grid size-10 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}: ${s.label}`}
              aria-current={i === index}
              className="group relative h-1.5 overflow-hidden rounded-full bg-white/25 transition-all duration-300"
              style={{ width: i === index ? 48 : 20 }}
            >
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-brand-gold"
                  style={{
                    width: paused ? "100%" : undefined,
                    animation: paused ? undefined : `hero-progress ${INTERVAL}ms linear forwards`,
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="grid size-10 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <style>{`@keyframes hero-progress{from{width:0}to{width:100%}}`}</style>
    </div>
  );
}
