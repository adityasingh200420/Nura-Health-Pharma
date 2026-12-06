import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, FlaskConical, HeartPulse, ShieldCheck, Stethoscope, Target } from "lucide-react";
import cardBack from "@/assets/images/product-card-back.webp";
import { catalogueStats, productsInArea, therapyAreas } from "@/content/products";
import { mission, site, values, vision } from "@/content/site";
import AreaIcon from "@/components/ui/AreaIcon";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/layout/PageHero";
import { ShieldArt } from "@/components/layout/HeroArt";
import ContactCTA from "@/components/layout/ContactCTA";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is a ${site.city}-based pharmaceutical company offering quality medicines manufactured by WHO-GMP certified companies.`,
  alternates: { canonical: "/about" },
};

const icons = { shield: ShieldCheck, flask: FlaskConical, heart: HeartPulse, stethoscope: Stethoscope };

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        visual={<ShieldArt />}
        eyebrow="About NuraHealth"
        title={
          <>
            Committed to better health <span className="text-brand-gold">and better life</span>
          </>
        }
        intro={`${site.name} is a pharmaceutical company based in ${site.city} (${site.stateShort}), bringing quality medicines to doctors, pharmacies and the patients they care for.`}
      />

      <section className="py-20 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title="A focused portfolio, built on quality" />
            <div data-reveal className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                NuraHealth Pharmaceuticals was built on a simple belief: every patient deserves medicine they can
                trust. We offer a carefully chosen range of formulations for conditions that doctors treat every day,
                from pain and acidity to allergies, vitamin B12 deficiency and infections.
              </p>
              <p>
                Every NuraHealth product is manufactured by WHO-GMP certified companies. Our range covers{" "}
                {catalogueStats.products} products in {catalogueStats.areas} therapy areas, in tablets, capsules,
                injections, suspensions and drops, so the right form is available for adults, children and infants.
              </p>
            </div>
            <dl data-reveal className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: String(catalogueStats.products), v: "Products" },
                { k: String(catalogueStats.areas), v: "Therapy areas" },
                { k: String(catalogueStats.forms), v: "Dosage forms" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-brand-line p-4 text-center">
                  <dt className="sr-only">{s.v}</dt>
                  <dd className="font-display text-3xl font-extrabold text-brand-red">{s.k}</dd>
                  <dd className="text-xs text-muted">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal className="overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-brand-line">
            <Image src={cardBack} alt="NuraHealth Pharmaceuticals brand card" placeholder="blur" sizes="(min-width: 1024px) 600px, 90vw" className="w-full" />
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist py-20 sm:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {[
            { title: "Our mission", body: mission, icon: Target, tone: "bg-brand-navy text-white", sub: "text-white/80" },
            { title: "Our vision", body: vision, icon: Compass, tone: "bg-white text-brand-navy", sub: "text-muted" },
          ].map(({ title, body, icon: Icon, tone, sub }) => (
            <div key={title} data-reveal className={`rounded-[1.75rem] p-10 shadow-card ${tone}`}>
              <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-gold to-brand-orange text-brand-navy-deep">
                <Icon aria-hidden className="size-7" />
              </span>
              <h2 className="mt-6 text-2xl font-bold">{title}</h2>
              <p className={`mt-3 text-lg leading-relaxed ${sub}`}>{body}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading align="center" eyebrow="What we stand for" title="Our values" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = icons[v.icon];
              return (
                <div key={v.title} data-reveal className="rounded-2xl border border-brand-line bg-white p-7 shadow-card">
                  <Icon aria-hidden className="size-8 text-brand-red" />
                  <h3 className="mt-5 text-lg font-bold text-brand-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-24">
        <Container>
          <SectionHeading eyebrow="Portfolio at a glance" title="Five therapy areas, one standard of quality" />
          <div className="mt-10 overflow-hidden rounded-2xl border border-brand-line">
            {therapyAreas.map((a) => (
              <div key={a.slug} data-reveal className="grid gap-4 border-b border-brand-line p-6 last:border-b-0 md:grid-cols-[260px_1fr] md:items-center">
                <Link href={`/products#${a.slug}`} className="flex items-center gap-3 font-display font-semibold text-brand-navy hover:text-brand-red">
                  <span className="grid size-10 place-items-center rounded-xl text-white" style={{ background: a.color }}>
                    <AreaIcon icon={a.icon} className="size-5" />
                  </span>
                  {a.name}
                </Link>
                <div className="flex flex-wrap gap-2">
                  {productsInArea(a.slug).map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="rounded-full border border-brand-line px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-red hover:text-brand-red"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
