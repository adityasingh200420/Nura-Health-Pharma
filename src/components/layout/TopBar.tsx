import { BadgeCheck, Download, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import Container from "@/components/ui/Container";

export default function TopBar() {
  return (
    <div className="bg-brand-navy text-white">
      <Container className="flex h-10 items-center justify-between gap-4 text-xs">
        <p className="flex items-center gap-2 truncate text-white/85">
          <BadgeCheck aria-hidden className="size-4 shrink-0 text-brand-gold" />
          <span className="truncate">Providing quality medicines, manufactured by WHO-GMP certified companies</span>
        </p>
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-white/85 transition-colors hover:text-white lg:flex"
          >
            <MapPin aria-hidden className="size-3.5" /> {site.address}, {site.city}
          </a>
          <a href={site.emailHref} className="hidden items-center gap-1.5 text-white/85 transition-colors hover:text-white xl:flex">
            <Mail aria-hidden className="size-3.5" /> {site.email}
          </a>
          <a href={site.phoneHref} className="flex items-center gap-1.5 text-white/85 transition-colors hover:text-white">
            <Phone aria-hidden className="size-3.5" /> {site.phone}
          </a>
          <a
            href={site.productCard}
            download
            className="flex items-center gap-1.5 font-semibold text-brand-gold transition-colors hover:text-white"
          >
            <Download aria-hidden className="size-3.5" /> Product card (PDF)
          </a>
        </div>
      </Container>
      <div className="brand-stripe h-[3px]" />
    </div>
  );
}
