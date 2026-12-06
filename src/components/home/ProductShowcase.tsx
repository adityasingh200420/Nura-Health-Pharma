import { ArrowRight } from "lucide-react";
import { products, productsInArea, therapyAreas } from "@/content/products";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/products/ProductCard";
import AreaTabs, { type AreaPanel } from "./AreaTabs";

export default function ProductShowcase() {
  const panels: AreaPanel[] = therapyAreas.map((a) => {
    const items = productsInArea(a.slug);
    return {
      slug: a.slug,
      name: a.name,
      color: a.color,
      count: items.length,
      content: (
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-5 [&::-webkit-scrollbar]:hidden">
          {items.map((p) => (
            <div key={p.slug} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      ),
    };
  });

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our products"
            title="Brands built for everyday practice"
            intro="Browse by therapy area. Every product shows its composition, pack size and key indications."
          />
          <Button href="/products" variant="outline" className="shrink-0">
            View all {products.length} products <ArrowRight aria-hidden className="size-4" />
          </Button>
        </div>
        <div className="mt-10">
          <AreaTabs panels={panels} />
        </div>
      </Container>
    </section>
  );
}
