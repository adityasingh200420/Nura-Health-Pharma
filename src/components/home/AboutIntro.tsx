import Image from "next/image";
import { ArrowRight, CircleCheckBig } from "lucide-react";
import logo from "@/assets/brand/logo.png";
import { experienceYears, site } from "@/content/site";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const points = [
  "Well-established molecules and combinations",
  "Tablets, capsules, injections, suspensions and drops",
  "Options for adults, children and infants",
  `Direct support from our team in ${site.city}`,
];

export default function AboutIntro() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-mist via-white to-brand-sky px-10 pt-10 pb-24 shadow-card sm:px-14 sm:pt-12 sm:pb-28">
            <div aria-hidden className="absolute -top-20 -right-20 size-64 rounded-full bg-brand-gold/20 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 -left-16 size-64 rounded-full bg-brand-red/10 blur-3xl" />
            <Image src={logo} alt="NuraHealth logo" sizes="(min-width: 1024px) 380px, 70vw" className="relative mx-auto w-[72%] max-w-[340px]" />
          </div>
          <div className="absolute right-4 -bottom-8 flex items-center gap-4 rounded-2xl bg-brand-navy px-6 py-5 text-white shadow-lift sm:-right-6">
            <p className="bg-gradient-to-b from-brand-gold to-brand-orange bg-clip-text font-display text-5xl leading-none font-extrabold text-transparent">
              {experienceYears}
            </p>
            <p className="font-display text-sm leading-snug font-semibold">
              years of experience
              <br />
              <span className="font-normal text-white/70">in the pharmaceutical trade</span>
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Our story"
            title={`${experienceYears} years of experience, now in every NuraHealth pack`}
            intro={`${site.name} is built on ${experienceYears} years of experience in the pharmaceutical trade. We have put everything we learned into a focused range of 16 medicines for pain, gastro care, allergy, nutritional support and infections, and every one is manufactured by a WHO-GMP certified company.`}
          />
          <ul data-reveal className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex gap-3 rounded-xl border border-brand-line bg-white p-4 text-sm text-brand-ink">
                <CircleCheckBig aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-red" />
                {p}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-8">
            <Button href="/about" variant="primary">
              Read our story <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
