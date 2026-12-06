import { areaBySlug, products } from "@/content/products";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import VisualAidCarousel, { type VisualAidItem } from "./VisualAidCarousel";

export default function ProductHighlights() {
  // One card per slide; products that share a slide (e.g. MD + INJ) link to the first one.
  const seen = new Set<string>();
  const items: VisualAidItem[] = [];
  for (const p of products) {
    if (!p.visualAid || seen.has(p.visualAid)) continue;
    seen.add(p.visualAid);
    const area = areaBySlug[p.area];
    items.push({ slug: p.slug, name: p.name, tagline: p.tagline, src: p.visualAid, color: area.color, area: area.name });
  }

  return (
    <section className="overflow-hidden bg-gradient-to-b from-white via-brand-mist/60 to-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Product highlights"
          title="See our brands up close"
          intro="Swipe through the visual aids our team shares with doctors: the key facts on each brand at a glance."
        />
      </Container>
      <div className="mt-4">
        <VisualAidCarousel items={items} />
      </div>
      <Container>
        <p className="text-xs text-muted">For healthcare professionals. Use medicines only as directed by a registered medical practitioner.</p>
      </Container>
    </section>
  );
}
