import Image from "next/image";
import Link from "next/link";
import shield from "@/assets/brand/shield.png";
import { cn } from "@/lib/cn";

/** Horizontal lockup: shield mark + "NuraHealth" wordmark, as on the product card. */
export default function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="NuraHealth Pharmaceuticals, home" className={cn("flex items-center gap-2.5", className)}>
      <Image src={shield} alt="" priority className="h-11 w-auto drop-shadow-sm sm:h-12" sizes="56px" />
      <span className="leading-none">
        <span className="block font-display text-[1.45rem] font-extrabold tracking-tight">
          <span className={tone === "light" ? "text-white" : "text-brand-red"}>Nura</span>
          <span className="text-[#e39b0b]">Health</span>
        </span>
        <span
          className={cn(
            "mt-1 block font-display text-[0.58rem] font-semibold tracking-[0.32em] uppercase",
            tone === "light" ? "text-white/70" : "text-brand-navy/70",
          )}
        >
          Pharmaceuticals
        </span>
      </span>
    </Link>
  );
}
