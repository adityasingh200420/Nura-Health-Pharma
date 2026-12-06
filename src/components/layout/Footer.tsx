import Link from "next/link";
import { Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { therapyAreas } from "@/content/products";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="relative mt-auto bg-brand-navy-deep text-white">
      <div className="brand-stripe h-1" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "22px 22px" }}
      />
      <Container className="relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <div className="inline-flex rounded-2xl bg-white px-4 py-3">
            <Logo />
          </div>
          <p className="mt-6 max-w-xs font-display text-lg font-semibold italic text-white">
            &ldquo;{site.tagline}&rdquo;
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
            Providing quality medicines, manufactured by WHO-GMP certified companies.
          </p>
        </div>

        <FooterCol title="Company">
          {nav.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {n.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Therapy areas">
          {therapyAreas.map((a) => (
            <FooterLink key={a.slug} href={`/products#${a.slug}`}>
              {a.name}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Get in touch">
          <li>
            <a href={site.phoneHref} className="flex items-center gap-3 text-white/80 transition-colors hover:text-white">
              <span className="grid size-9 place-items-center rounded-full bg-white/10">
                <Phone aria-hidden className="size-4" />
              </span>
              {site.phone}
            </a>
          </li>
          <li>
            <a href={site.emailHref} className="flex items-center gap-3 text-white/80 transition-colors hover:text-white">
              <span className="grid size-9 place-items-center rounded-full bg-white/10">
                <Mail aria-hidden className="size-4" />
              </span>
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white/80 transition-colors hover:text-white"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">
                <MapPin aria-hidden className="size-4" />
              </span>
              {site.address}, {site.city} ({site.stateShort})
            </a>
          </li>
          <li>
            <Link href="/contact" className="flex items-center gap-3 text-white/80 transition-colors hover:text-white">
              <span className="grid size-9 place-items-center rounded-full bg-white/10">
                <MessageCircle aria-hidden className="size-4" />
              </span>
              Send an enquiry
            </Link>
          </li>
          <li>
            <a
              href={site.productCard}
              download
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-gold px-5 py-2.5 font-display text-sm font-semibold text-brand-navy-deep transition-colors hover:bg-white"
            >
              <Download aria-hidden className="size-4" /> Product card (PDF)
            </a>
          </li>
        </FooterCol>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="py-6 text-xs leading-relaxed text-white/55">
          <p>
            Product information on this website is intended for registered medical practitioners and healthcare
            professionals. Medicines should be taken only as prescribed by a doctor.
          </p>
          <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row">
            <p>© 2026 {site.name}. All rights reserved.</p>
            <p>
              {site.address}, {site.city} ({site.stateShort}), {site.country}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 font-display text-sm font-semibold tracking-[0.18em] text-brand-gold uppercase">{title}</h3>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-white/75 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
