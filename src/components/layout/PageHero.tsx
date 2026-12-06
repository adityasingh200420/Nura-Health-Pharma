import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Wave from "@/components/ui/Wave";

type Crumb = { label: string; href?: string };

export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  visual,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  children?: React.ReactNode;
  /** Optional artwork shown on the right on large screens. */
  visual?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy-deep">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#1c62c3_0%,transparent_55%)]" />
      <div aria-hidden className="absolute -top-28 -left-24 -z-10 size-[360px] rounded-full bg-brand-red/20 blur-[110px]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.08]"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "26px 26px" }}
      />
      <Container className="pt-10 pb-28 sm:pt-12 sm:pb-32">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight aria-hidden className="size-3.5" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white/90">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow mb-4 text-brand-gold">{eyebrow}</p>}
            <h1 className="text-4xl leading-tight font-extrabold text-white sm:text-5xl">{title}</h1>
            {intro && <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>}
            {children}
          </div>
          {visual && <div className="hidden lg:block">{visual}</div>}
        </div>
      </Container>
      <Wave className="absolute inset-x-0 bottom-0 text-white" />
    </section>
  );
}
