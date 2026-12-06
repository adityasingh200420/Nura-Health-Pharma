import Hero from "@/components/home/Hero";
import StatsBand from "@/components/home/StatsBand";
import AboutIntro from "@/components/home/AboutIntro";
import TherapyAreas from "@/components/home/TherapyAreas";
import ProductShowcase from "@/components/home/ProductShowcase";
import ProductHighlights from "@/components/home/ProductHighlights";
import QualitySection from "@/components/home/QualitySection";
import ProductCardDownload from "@/components/home/ProductCardDownload";
import ContactCTA from "@/components/layout/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <AboutIntro />
      <TherapyAreas />
      <ProductShowcase />
      <ProductHighlights />
      <QualitySection />
      <ProductCardDownload />
      <ContactCTA />
    </>
  );
}
