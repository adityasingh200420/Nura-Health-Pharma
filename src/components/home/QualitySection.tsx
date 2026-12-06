import { FlaskConical, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { values } from "@/content/site";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const icons = { shield: ShieldCheck, flask: FlaskConical, heart: HeartPulse, stethoscope: Stethoscope };

export default function QualitySection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy py-20 sm:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,#1c62c3_0%,transparent_50%)]" />
      <div aria-hidden className="absolute -right-32 -bottom-40 -z-10 size-[480px] rounded-full border-[60px] border-white/5" />
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            tone="light"
            eyebrow="Our promise"
            title="Quality is not a department. It is how we work."
            intro="From the manufacturers we partner with to the formulations we choose, every decision starts with the patient who will take the medicine."
          />
          <div data-reveal className="mt-8">
            <Button href="/quality" variant="light">
              Our quality commitment
            </Button>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {values.map((v) => {
            const Icon = icons[v.icon];
            return (
              <div
                key={v.title}
                data-reveal
                className="group rounded-2xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur transition-colors hover:bg-white/[0.1] sm:[&:nth-child(even)]:translate-y-8"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-gold to-brand-orange text-brand-navy-deep">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{v.body}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
