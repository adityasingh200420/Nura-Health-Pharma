import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Expand, Info, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { areaBySlug, getProduct, products } from "@/content/products";
import { site } from "@/content/site";
import AreaIcon from "@/components/ui/AreaIcon";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/products/ProductCard";
import ProductPack from "@/components/products/ProductPack";
import ContactCTA from "@/components/layout/ContactCTA";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} (${product.composition})`,
    description: `${product.name} ${product.form.toLowerCase()} by ${site.name}: ${product.composition}. ${product.indications}.`,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  // params is URL data: read it inside Suspense so the route shell stays shared across links.
  return (
    <>
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetail params={params} />
      </Suspense>
      <ContactCTA />
    </>
  );
}

function ProductSkeleton() {
  return (
    <Container className="grid gap-10 pt-16 pb-24 lg:grid-cols-2">
      <div className="aspect-square animate-pulse rounded-[2rem] bg-brand-mist" />
      <div className="space-y-4">
        <div className="h-6 w-40 animate-pulse rounded-full bg-brand-mist" />
        <div className="h-12 w-3/4 animate-pulse rounded-xl bg-brand-mist" />
        <div className="h-40 animate-pulse rounded-2xl bg-brand-mist" />
      </div>
    </Container>
  );
}

async function ProductDetail({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const area = areaBySlug[product.area];

  const sameArea = products.filter((p) => p.area === product.area && p.slug !== product.slug);
  const others = products.filter((p) => p.area !== product.area && p.featured);
  const related = [...sameArea, ...others].slice(0, 4);

  const details = [
    { label: "Dosage form", value: product.form },
    { label: "Pack size", value: product.pack },
    { label: "Therapy area", value: area.name },
    { label: "Manufacturing", value: "WHO-GMP certified company" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Drug",
    name: product.name,
    activeIngredient: product.composition,
    dosageForm: product.form,
    brand: { "@type": "Brand", name: site.shortName },
    url: `${site.url}/products/${product.slug}`,
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-mist to-white">
        <Container className="pt-8 pb-6 sm:pb-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <li>
                <Link href="/" className="hover:text-brand-navy">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-navy">
                  Products
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li>
                <Link href={`/products#${area.slug}`} className="hover:text-brand-navy">
                  {area.name}
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-brand-navy">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div
              className="relative overflow-hidden rounded-[2rem] border border-brand-line p-10 shadow-card sm:p-16"
              style={{ background: `radial-gradient(circle at 50% 35%, #ffffff 0%, ${area.color}1f 100%)` }}
            >
              <div aria-hidden className="absolute inset-x-0 bottom-0 brand-stripe h-1.5" />
              <ProductPack product={product} priority sizes="(min-width: 1024px) 420px, 80vw" className="mx-auto max-w-[380px]" />
            </div>

            <div>
              <Link
                href={`/products#${area.slug}`}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-white"
                style={{ background: area.color }}
              >
                <AreaIcon icon={area.icon} className="size-3.5" /> {area.name}
              </Link>
              <h1 className="mt-4 text-4xl font-extrabold text-brand-red sm:text-5xl">{product.name}</h1>
              <p className="mt-2 font-display font-medium text-muted">
                {product.form} · {product.pack}
              </p>
              {product.tagline && (
                <p className="mt-4 border-l-4 border-brand-gold pl-4 font-display text-lg font-semibold text-brand-navy italic">
                  {product.tagline}
                </p>
              )}

              <div className="mt-8 rounded-2xl border border-brand-line bg-white p-6 shadow-card">
                <p className="eyebrow">Composition</p>
                <p className="mt-2 text-lg leading-relaxed font-medium text-brand-ink">{product.composition}</p>
                <div className="my-5 h-px bg-brand-line" />
                <p className="eyebrow">Indications</p>
                <p className="mt-2 text-lg font-semibold text-brand-blue">{product.indications}</p>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                {details.map((d) => (
                  <div key={d.label} className="rounded-xl bg-brand-mist/70 px-4 py-3">
                    <dt className="text-xs text-muted">{d.label}</dt>
                    <dd className="mt-0.5 flex items-center gap-1.5 font-display text-sm font-semibold text-brand-navy">
                      {d.label === "Manufacturing" && <ShieldCheck aria-hidden className="size-4 text-brand-red" />}
                      {d.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`/contact?product=${product.slug}`} variant="accent">
                  <MessageCircle aria-hidden className="size-4" /> Enquire about {product.name}
                </Button>
                <Button href={site.phoneHref} variant="outline">
                  <Phone aria-hidden className="size-4" /> {site.phone}
                </Button>
              </div>

              <p className="mt-8 flex gap-3 rounded-xl border border-brand-gold/40 bg-brand-gold/10 p-4 text-xs leading-relaxed text-brand-ink/80">
                <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-orange" />
                This information is intended for registered medical practitioners and healthcare professionals. Use
                only as directed by a doctor.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {product.visualAid && (
        <section className="py-16 sm:py-20">
          <Container>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading eyebrow="Visual aid" title={`${product.name} at a glance`} />
              <a
                href={product.visualAid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-brand-navy hover:text-brand-red"
              >
                <Expand aria-hidden className="size-4" /> View full size
              </a>
            </div>
            <figure className="mt-8">
              <div className="relative aspect-[900/666] overflow-hidden rounded-[1.5rem] shadow-lift ring-1 ring-brand-line">
                <Image src={product.visualAid} alt={`${product.name} visual aid`} fill sizes="(min-width: 1280px) 1216px, 94vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-xs text-muted">
                For healthcare professionals. Use only as directed by a registered medical practitioner.
              </figcaption>
            </figure>
          </Container>
        </section>
      )}

      <section className="bg-brand-mist/60 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="You may also look at" title="Related products" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
