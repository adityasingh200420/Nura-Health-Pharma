import type { Metadata } from "next";
import { Download } from "lucide-react";
import { products, therapyAreas } from "@/content/products";
import { site } from "@/content/site";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PageHero from "@/components/layout/PageHero";
import { PackFan } from "@/components/layout/HeroArt";
import ContactCTA from "@/components/layout/ContactCTA";
import ProductCard from "@/components/products/ProductCard";
import ProductExplorer from "@/components/products/ProductExplorer";

export const metadata: Metadata = {
  title: "Products",
  description: `Browse all ${products.length} NuraHealth products across pain and inflammation, gastro care, allergy and steroid, nutritional support and antibiotics.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const cards = Object.fromEntries(products.map((p) => [p.slug, <ProductCard key={p.slug} product={p} />]));
  return (
    <>
      <PageHero
        crumbs={[{ label: "Products" }]}
        visual={<PackFan slugs={["nurazole-dsr", "nuragesic-sp", "nuracobal-od-inj"]} />}
        eyebrow="Product catalogue"
        title="Our products"
        intro={`${products.length} products across ${therapyAreas.length} therapy areas, each manufactured by WHO-GMP certified companies. Search by brand, molecule or condition.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={site.productCard} variant="accent" download>
            <Download aria-hidden className="size-4" /> Download product card
          </Button>
        </div>
      </PageHero>
      <Container className="relative z-10 -mt-12 pb-24">
        <ProductExplorer cards={cards} />
      </Container>
      <ContactCTA />
    </>
  );
}
