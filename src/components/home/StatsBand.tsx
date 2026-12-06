import { Award, Boxes, Layers, ShieldCheck } from "lucide-react";
import { catalogueStats } from "@/content/products";
import { experienceYears } from "@/content/site";
import Container from "@/components/ui/Container";

const stats = [
  { value: `${experienceYears}`, label: "Years of experience in pharma", icon: Award },
  { value: String(catalogueStats.products), label: "Brands in our portfolio", icon: Boxes },
  { value: String(catalogueStats.areas), label: "Therapy areas covered", icon: Layers },
  { value: "WHO-GMP", label: "Certified manufacturing partners", icon: ShieldCheck },
];

export default function StatsBand() {
  return (
    <section aria-label="NuraHealth at a glance" className="relative z-10 -mt-16 sm:-mt-20">
      <Container>
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-brand-line bg-white shadow-lift lg:grid-cols-4">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              data-reveal
              className="flex items-center gap-4 border-brand-line p-5 sm:p-7 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:not(:last-child)]:lg:border-r odd:border-r"
            >
              <span className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-brand-mist text-brand-navy sm:grid">
                <Icon aria-hidden className="size-6" />
              </span>
              <div>
                <p className="font-display text-2xl font-extrabold text-brand-red sm:text-3xl">{value}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted sm:text-sm">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
