import Image from "next/image";
import { Download, FileText } from "lucide-react";
import cardFront from "@/assets/images/product-card-front.webp";
import { products } from "@/content/products";
import { site } from "@/content/site";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function ProductCardDownload() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-mist to-brand-sky">
          <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
            <div data-reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-navy shadow-card">
                <FileText aria-hidden className="size-4 text-brand-red" /> PDF · A4 · 2 pages
              </span>
              <h2 className="mt-5 text-3xl font-bold text-brand-navy sm:text-4xl">Product reminder card</h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted">
                All {products.length} NuraHealth products on a single page, with composition, pack size and key
                indications. Handy for clinics, pharmacies and field teams.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={site.productCard} variant="accent" download>
                  <Download aria-hidden className="size-4" /> Download PDF
                </Button>
                <Button href="/products" variant="outline">
                  Browse online
                </Button>
              </div>
            </div>
            <div data-reveal className="relative">
              <div className="rotate-[-2.5deg] overflow-hidden rounded-xl bg-white shadow-lift ring-1 ring-brand-line transition-transform duration-500 hover:rotate-0">
                <Image
                  src={cardFront}
                  alt="NuraHealth product reminder card listing all products by therapy area"
                  placeholder="blur"
                  sizes="(min-width: 1024px) 620px, 90vw"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
