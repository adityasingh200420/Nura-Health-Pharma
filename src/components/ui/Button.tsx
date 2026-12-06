import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "outline" | "light" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-brand-navy text-white hover:bg-brand-navy-deep shadow-card",
  accent: "bg-brand-red text-white hover:bg-brand-red-bright shadow-card",
  outline: "border border-brand-navy/25 text-brand-navy hover:border-brand-navy hover:bg-brand-mist",
  light: "bg-white text-brand-navy hover:bg-brand-mist shadow-card",
  ghost: "border border-white/40 text-white hover:bg-white/10",
};

type Props = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  download?: boolean;
  external?: boolean;
};

export default function Button({ href, variant = "primary", className, children, download, external }: Props) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
    styles[variant],
    className,
  );
  const isPlain = download || external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  if (isPlain) {
    return (
      <a
        href={href}
        className={cls}
        download={download || undefined}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
