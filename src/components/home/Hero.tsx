import Image from "next/image";
import { ArrowRight, BadgeCheck, Download, FlaskConical, ShieldCheck } from "lucide-react";
import shield from "@/assets/brand/shield.png";
import { getProduct, type Product } from "@/content/products";
import { site } from "@/content/site";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Wave from "@/components/ui/Wave";
import ProductPack from "@/components/products/ProductPack";
import HeroSlider, { type HeroSlide } from "./HeroSlider";

const pick = (...slugs: string[]) => slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));

function SlideText({
  eyebrow,
  title,
  body,
  heading = "h2",
}: {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  heading?: "h1" | "h2";
}) {
  const H = heading;
  return (
    <div className="max-w-xl">
      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90 backdrop-blur">
        <span className="size-1.5 rounded-full bg-brand-gold" /> {eyebrow}
      </p>
      <H className="text-4xl leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]">{title}</H>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">{body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/products" variant="accent">
          Explore products <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
        <Button href={site.productCard} variant="ghost" download>
          <Download aria-hidden className="size-4" /> Product card
        </Button>
      </div>
    </div>
  );
}

/** Three packs arranged on a glowing stage. */
function PackStage({ items, priority }: { items: Product[]; priority?: boolean }) {
  const [left, center, right] = items;
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[560px]">
      <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22),rgba(255,255,255,0.04)_60%,transparent_72%)]" />
      <div aria-hidden className="absolute inset-[16%] rounded-full border border-white/15" />
      <div aria-hidden className="absolute inset-[3%] rounded-full border border-dashed border-white/10" />
      <Image
        src={shield}
        alt=""
        priority={priority}
        sizes="140px"
        className="absolute top-[4%] left-1/2 w-[22%] -translate-x-1/2 opacity-95 drop-shadow-[0_10px_30px_rgba(245,194,26,0.35)]"
      />
      {left && (
        <div className="absolute bottom-[4%] left-[2%] w-[38%] animate-float [animation-delay:-2s]">
          <ProductPack product={left} sizes="220px" priority={priority} />
        </div>
      )}
      {right && (
        <div className="absolute right-[2%] bottom-[4%] w-[38%] animate-float [animation-delay:-4s]">
          <ProductPack product={right} sizes="220px" priority={priority} />
        </div>
      )}
      {center && (
        <div className="absolute bottom-0 left-1/2 w-[44%] -translate-x-1/2 animate-float">
          <ProductPack product={center} sizes="260px" priority={priority} />
        </div>
      )}
    </div>
  );
}

function QualityVisual() {
  const [pack] = pick("nuramox-cv-625");
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[560px]">
      <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.2),transparent_70%)]" />
      <div className="absolute top-[10%] left-[4%] w-[62%] rounded-3xl border border-white/20 bg-white/10 p-6 shadow-lift backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-brand-gold text-brand-navy-deep">
            <ShieldCheck className="size-6" />
          </span>
          <div>
            <p className="font-display text-xl font-bold text-white">WHO-GMP</p>
            <p className="text-xs text-white/70">Certified manufacturing partners</p>
          </div>
        </div>
        <ul className="mt-5 space-y-3 text-sm text-white/85">
          {["Consistent batch quality", "Documented processes", "Controlled raw materials"].map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <BadgeCheck aria-hidden className="size-4 shrink-0 text-brand-gold" /> {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute right-[10%] bottom-[30%] flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-lift">
        <FlaskConical aria-hidden className="size-5 text-brand-red" />
        <span className="font-display text-sm font-semibold text-brand-navy">5 dosage forms</span>
      </div>
      {pack && (
        <div className="absolute right-[2%] bottom-0 w-[40%] animate-float">
          <ProductPack product={pack} sizes="240px" />
        </div>
      )}
    </div>
  );
}

export default function Hero() {
  const slides: HeroSlide[] = [
    {
      key: "brand",
      label: "Committed to better health",
      content: (
        <SlideText
          heading="h1"
          eyebrow="NuraHealth Pharmaceuticals"
          title={
            <>
              Committed to <span className="text-brand-gold">Better Health</span> and Better Life.
            </>
          }
          body="Sixteen well-established medicines for the conditions doctors treat every day, each one manufactured by a WHO-GMP certified company."
        />
      ),
      visual: <PackStage priority items={pick("nuragesic-sp", "nuraraft", "nuracobal-od-inj")} />,
    },
    {
      key: "therapy",
      label: "Pain and gastro care",
      content: (
        <SlideText
          eyebrow="Pain & Gastro Care"
          title={
            <>
              Relief your patients can <span className="text-brand-gold">count on</span>.
            </>
          }
          body="Proven combinations for post-operative and musculoskeletal pain, acidity, reflux, nausea and infant colic, in forms for every age."
        />
      ),
      visual: <PackStage items={pick("nurazole-dsr", "nurapeptin", "nuragesic-p")} />,
    },
    {
      key: "quality",
      label: "WHO-GMP quality",
      content: (
        <SlideText
          eyebrow="Quality first"
          title={
            <>
              Manufactured by <span className="text-brand-gold">WHO-GMP certified</span> companies.
            </>
          }
          body="We entrust production only to WHO-GMP certified companies, so every pack is made under the same documented controls."
        />
      ),
      visual: <QualityVisual />,
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-brand-navy-deep">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#1c62c3_0%,transparent_55%),radial-gradient(ellipse_at_bottom_left,#0d3a8b_0%,transparent_60%)]" />
      <div aria-hidden className="absolute -top-32 -left-24 -z-10 size-[420px] rounded-full bg-brand-red/25 blur-[120px]" />
      <div aria-hidden className="absolute right-0 bottom-0 -z-10 size-[380px] rounded-full bg-brand-gold/15 blur-[120px]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.08]"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "26px 26px" }}
      />
      <Container className="pt-14 pb-28 sm:pt-20 lg:pt-16 lg:pb-36">
        <HeroSlider slides={slides} />
      </Container>
      <Wave className="absolute inset-x-0 bottom-0 text-white" />
    </section>
  );
}
