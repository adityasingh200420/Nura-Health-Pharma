import type { Metadata } from "next";
import { BadgeCheck, Building2, ClipboardCheck, FileText, FlaskConical, Pill, Pipette, ShieldCheck, Syringe, Tablets, Users } from "lucide-react";
import { dosageForms, products } from "@/content/products";
import { site } from "@/content/site";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/layout/PageHero";
import { ShieldArt } from "@/components/layout/HeroArt";
import ContactCTA from "@/components/layout/ContactCTA";

export const metadata: Metadata = {
  title: "Quality",
  description: "Every NuraHealth product is manufactured by WHO-GMP certified companies. Learn what that means for doctors and patients.",
  alternates: { canonical: "/quality" },
};

const gmp = [
  { title: "Facilities and equipment", body: "Clean, controlled premises and qualified equipment designed for safe production.", icon: Building2 },
  { title: "Controlled materials", body: "Raw and packing materials are sourced, tested and released under defined specifications.", icon: FlaskConical },
  { title: "Validated processes", body: "Each step of manufacturing follows approved, validated procedures, batch after batch.", icon: ClipboardCheck },
  { title: "Quality control testing", body: "Finished products are tested against standards before release to the market.", icon: BadgeCheck },
  { title: "Complete documentation", body: "Batch records make every pack traceable from raw material to dispatch.", icon: FileText },
  { title: "Trained people", body: "Staff are trained in hygiene, procedures and their responsibilities for quality.", icon: Users },
];

const formIcons = { Tablet: Tablets, Capsule: Pill, Injection: Syringe, Suspension: FlaskConical, Drops: Pipette };

export default function QualityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Quality" }]}
        visual={<ShieldArt badge />}
        eyebrow="Quality"
        title={
          <>
            Quality you can <span className="text-brand-gold">rely on</span>
          </>
        }
        intro="Every NuraHealth product is manufactured by WHO-GMP certified companies, so each pack meets the same standard of safety and consistency."
      />

      <section className="py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="WHO-GMP"
              title="What WHO-GMP certification means"
              intro="Good Manufacturing Practice (GMP) guidelines from the World Health Organization set out how medicines must be produced and controlled, so that quality is built into every batch rather than checked only at the end."
            />
            <div data-reveal className="mt-8 flex items-center gap-4 rounded-2xl bg-brand-navy p-6 text-white shadow-lift">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-gold text-brand-navy-deep">
                <ShieldCheck aria-hidden className="size-7" />
              </span>
              <p className="font-display leading-snug font-semibold">
                All {products.length} NuraHealth products are manufactured by WHO-GMP certified companies.
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {gmp.map(({ title, body, icon: Icon }) => (
              <div key={title} data-reveal className="rounded-2xl border border-brand-line bg-white p-7 shadow-card">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-mist text-brand-navy">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-brand-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist py-20 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Dosage forms"
            title="The right form for every patient"
            intro="From tablets for adults to paediatric suspension and infant drops."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {dosageForms.map((f) => {
              const Icon = formIcons[f];
              const count = products.filter((p) => p.form === f).length;
              return (
                <div key={f} data-reveal className="rounded-2xl bg-white p-6 text-center shadow-card">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-gradient-to-br from-brand-red to-brand-red-bright text-white">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <p className="mt-4 font-display text-lg font-bold text-brand-navy">{f === "Drops" ? f : `${f}s`}</p>
                  <p className="text-sm text-muted">
                    {count} {count === 1 ? "product" : "products"}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Button href={site.productCard} variant="primary" download>
              Download product card
            </Button>
          </div>
        </Container>
      </section>

      <div className="h-20 sm:h-28" />
      <ContactCTA />
    </>
  );
}
