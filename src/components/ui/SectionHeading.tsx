import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", className }: Props) {
  const light = tone === "light";
  return (
    <div data-reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-3 flex items-center gap-3", align === "center" && "justify-center", light && "text-brand-gold")}>
          <span aria-hidden className={cn("h-0.5 w-8 rounded-full", light ? "bg-brand-gold" : "bg-brand-red")} />
          {eyebrow}
        </p>
      )}
      <h2 className={cn("text-3xl font-bold leading-tight sm:text-4xl", light ? "text-white" : "text-brand-navy")}>{title}</h2>
      {intro && <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-white/80" : "text-muted")}>{intro}</p>}
    </div>
  );
}
