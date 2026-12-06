import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { productsInArea, therapyAreas } from "@/content/products";
import AreaIcon from "@/components/ui/AreaIcon";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Wave from "@/components/ui/Wave";

export default function TherapyAreas() {
  return (
    <section className="relative bg-brand-mist">
      <Wave flip className="absolute inset-x-0 top-0 text-white" />
      <Container className="relative py-24 sm:py-32">
        <SectionHeading
          align="center"
          eyebrow="Therapy areas"
          title="Five therapy areas, chosen with purpose"
          intro="A focused range for the conditions seen most often in everyday practice, from pain and acidity to infections."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {therapyAreas.map((a, i) => {
            const items = productsInArea(a.slug);
            return (
              <Link
                key={a.slug}
                href={`/products#${a.slug}`}
                data-reveal
                className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: a.color }} />
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl text-white shadow-card" style={{ background: a.color }}>
                    <AreaIcon icon={a.icon} className="size-7" />
                  </span>
                  <ArrowUpRight aria-hidden className="size-5 text-brand-line transition-colors group-hover:text-brand-navy" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-brand-navy">{a.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.summary}</p>
                <p className="mt-auto pt-6 font-display text-sm font-semibold" style={{ color: a.color }}>
                  {items.length} {items.length === 1 ? "product" : "products"}
                </p>
              </Link>
            );
          })}
        </div>
      </Container>
      <Wave className="absolute inset-x-0 bottom-0 text-white" />
    </section>
  );
}
