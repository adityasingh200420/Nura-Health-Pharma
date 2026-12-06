import { cn } from "@/lib/cn";

/** Soft double wave, echoing the brand card's top and bottom edges. */
export default function Wave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block h-16 w-full sm:h-24", flip && "rotate-180", className)}
    >
      <path fill="currentColor" fillOpacity="0.55" d="M0 64c180-34 420-50 720-22s560 34 720 0v78H0z" />
      <path fill="currentColor" d="M0 92c240-30 520-36 780-12s480 26 660 2v38H0z" />
    </svg>
  );
}
