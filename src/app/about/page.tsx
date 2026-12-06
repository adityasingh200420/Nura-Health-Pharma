import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, FlaskConical, HeartPulse, Quote, ShieldCheck, Stethoscope, Target } from "lucide-react";
import cardBack from "@/assets/images/product-card-back.webp";
import { catalogueStats, productsInArea, therapyAreas } from "@/content/products";
import { experienceYears, howWeWork, mission, site, story, values, vision } from "@/content/site";
import AreaIcon from "@/components/ui/AreaIcon";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/layout/PageHero";
import { YearsBadge } from "@/components/layout/HeroArt";
import ContactCTA from "@/components/layout/ContactCTA";

export const metadata: Metadata = {
  title: "About Us",
  description: `The NuraHealth story: ${experienceYears} years of experience in the pharmaceutical trade, now behind a focused range of ${catalogueStats.products} everyday medicines from ${site.city}, each manufactured by a WHO-GMP certified company.`,
  alternates: { canonical: "/about" },
};

const icons = { shield: ShieldCheck, flask: FlaskConical, heart: HeartPulse, stethoscope: Stethoscope };

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }]}
        visual={<YearsBadge years={experienceYears} />}
        eyebrow="About NuraHealth"
        title={
          <>
            {experienceYears} years of experience. <span className="text-brand-gold">One promise: better health.</span>
          </>
        }
        intro={`${site.name} brings ${experienceYears} years of experience in the pharmaceutical trade to a focused range of ${catalogueStats.products} everyday medicines, each one manufactured by a WHO-GMP certified company.`}
      />

      {/* Our story */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="Our story" title="From the field to a family of trusted brands" />
            <div data-reveal className="mt-8 overflow-hidden rounded-[1.75rem] bg-brand-navy p-8 text-white shadow-lift">
              <p className="bg-gradient-to-b from-brand-gold to-brand-orange bg-clip-text font-display text-7xl leading-none font-extrabold text-transparent">
                {experienceYears}
              </p>
              <p className="mt-2 font-display text-lg font-semibold">years of experience in the pharmaceutical trade</p>
              <div className="my-6 h-px bg-white/15" />
              <dl className="grid grid-cols-3 gap-3 text-center">
                {[
                  { k: String(catalogueStats.products), v: "Brands" },
                  { k: String(catalogueStats.areas), v: "Therapy areas" },
                  { k: String(catalogueStats.forms), v: "Dosage forms" },
                ].map((x) => (
                  <div key={x.v}>
                    <dt className="sr-only">{x.v}</dt>
                    <dd className="font-display text-2xl font-extrabold text-white">{x.k}</dd>
                    <dd className="text-[0.7rem] text-white/65">{x.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal className="mt-6 hidden overflow-hidden rounded-[1.5rem] shadow-card ring-1 ring-brand-line lg:block">
              <Image
                src={cardBack}
                alt="NuraHealth Pharmaceuticals: Committed to Better Health and Better Life"
                placeholder="blur"
                sizes="440px"
                className="w-full"
              />
            </div>
          </div>

          <ol className="relative">
            <span aria-hidden className="absolute top-2 bottom-2 left-[1.15rem] w-0.5 bg-gradient-to-b from-brand-red via-brand-orange to-brand-gold sm:left-[1.4rem]" />
            {story.map((c, i) => (
              <li key={c.label} data-reveal className="relative pb-12 pl-14 last:pb-0 sm:pl-20">
                <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-white font-display text-sm font-bold text-brand-red shadow-card ring-2 ring-brand-red/20 sm:size-12 sm:text-base">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="eyebrow pt-2 sm:pt-3">{c.label}</p>
                <h3 className="mt-2 text-2xl font-bold text-brand-navy sm:text-3xl">{c.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{c.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What sets us apart */}
      <section className="bg-brand-mist py-20 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What sets us apart"
            title="The principles behind every product"
            intro="The same four principles guide every product we add and every pack that leaves our partners' facilities."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = icons[v.icon];
              return (
                <div key={v.title} data-reveal className="rounded-2xl bg-white p-7 shadow-card">
                  <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-red to-brand-red-bright text-white">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-brand-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="From formulation to prescription"
            intro="A simple process, followed the same way for every product in our range."
          />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((step, i) => (
              <li key={step.title} data-reveal className="relative rounded-2xl border border-brand-line bg-white p-7 shadow-card">
                <span className="font-display text-4xl font-extrabold text-brand-sky">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-brand-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                {i < howWeWork.length - 1 && (
                  <ArrowRight aria-hidden className="absolute top-1/2 -right-4 hidden size-6 -translate-y-1/2 text-brand-line lg:block" />
                )}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Mission and vision */}
      <section className="pb-20 sm:pb-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {[
            { title: "Our mission", body: mission, icon: Target, tone: "bg-brand-navy text-white", sub: "text-white/85" },
            { title: "Our vision", body: vision, icon: Compass, tone: "bg-white text-brand-navy ring-1 ring-brand-line", sub: "text-muted" },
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

      {/* Portfolio */}
      <section className="bg-brand-mist py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our portfolio"
            title="Five therapy areas, one standard of quality"
            intro="Every brand in our range, grouped by the conditions it treats."
          />
          <div className="mt-10 overflow-hidden rounded-2xl border border-brand-line bg-white">
            {therapyAreas.map((a) => (
              <div
                key={a.slug}
                data-reveal
                className="grid gap-4 border-b border-brand-line p-6 last:border-b-0 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:gap-10"
              >
                <div className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: a.color }}>
                    <AreaIcon icon={a.icon} className="size-5" />
                  </span>
                  <div>
                    <Link href={`/products#${a.slug}`} className="font-display text-lg font-semibold text-brand-navy hover:text-brand-red">
                      {a.name}
                    </Link>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{a.summary}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 md:justify-end">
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

      {/* Tagline */}
      <section className="py-20 sm:py-24">
        <Container className="max-w-4xl text-center">
          <Quote aria-hidden className="mx-auto size-10 text-brand-gold" />
          <p data-reveal className="mt-4 font-display text-3xl leading-tight font-bold text-brand-navy sm:text-4xl">
            {site.tagline}
          </p>
          <p data-reveal className="mt-4 font-display text-sm font-semibold tracking-[0.2em] text-brand-red uppercase">
            {experienceYears} years of experience · {catalogueStats.products} brands · WHO-GMP manufacturing
          </p>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
