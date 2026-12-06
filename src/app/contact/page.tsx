import type { Metadata } from "next";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import Container from "@/components/ui/Container";
import PageHero from "@/components/layout/PageHero";
import { PackFan } from "@/components/layout/HeroArt";
import EnquiryForm from "@/components/contact/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name}, ${site.address}, ${site.city} (${site.stateShort}). Call ${site.phone}, email ${site.email} or send an enquiry.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, title: "Call us", body: site.phone, href: site.phoneHref, cta: "Call now" },
    { icon: Mail, title: "Email us", body: site.email, href: site.emailHref, cta: "Write" },
    {
      icon: MapPin,
      title: "Office",
      body: `${site.address}, ${site.city} (${site.stateShort})`,
      href: site.mapsUrl,
      cta: "Directions",
      external: true,
    },
    { icon: Download, title: "Product card", body: "All products on one page (PDF)", href: site.productCard, cta: "Download", download: true },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        visual={<PackFan slugs={["nuramox-cv-625", "nuraraft", "nurakast-l"]} />}
        eyebrow="Contact"
        title="Get in touch"
        intro="Questions about a product, availability or orders? Call us or send an enquiry and our team will get back to you."
      />
      <section className="pb-24">
        <Container className="relative z-10 -mt-12 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="grid content-start gap-4">
            {cards.map(({ icon: Icon, title, body, href, cta, download, external }) => (
              <div key={title} className="flex items-center gap-4 rounded-2xl border border-brand-line bg-white p-5 shadow-card">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-mist text-brand-red">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">{title}</p>
                  <p className="font-display font-semibold break-words text-brand-navy">{body}</p>
                </div>
                {href && (
                  <a
                    href={href}
                    download={download || undefined}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="shrink-0 rounded-full border border-brand-line px-4 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-mist"
                  >
                    {cta}
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="rounded-[1.75rem] border border-brand-line bg-white p-6 shadow-lift sm:p-10">
            <h2 className="text-2xl font-bold text-brand-navy">Send an enquiry</h2>
            <p className="mt-1 mb-8 text-sm text-muted">Fields marked * are required.</p>
            <EnquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
