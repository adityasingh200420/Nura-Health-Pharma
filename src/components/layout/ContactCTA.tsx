import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function ContactCTA() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-red via-[#b8141d] to-brand-red-bright px-8 py-12 sm:px-14 sm:py-16">
          <div aria-hidden className="absolute -top-24 -right-10 -z-10 size-72 rounded-full bg-brand-orange/40 blur-3xl" />
          <div aria-hidden className="absolute -bottom-28 left-1/3 -z-10 size-72 rounded-full bg-brand-gold/25 blur-3xl" />
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div data-reveal className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Questions about a product or its availability?</h2>
              <p className="mt-3 text-white/85 sm:text-lg">
                Doctors, chemists and distributors can reach our team in {site.city} directly by phone, WhatsApp or email.
              </p>
            </div>
            <div data-reveal className="flex flex-wrap gap-3">
              <Button href={site.phoneHref} variant="light">
                <Phone aria-hidden className="size-4" /> {site.phone}
              </Button>
              <Button href="/contact" variant="ghost">
                <MessageCircle aria-hidden className="size-4" /> Send an enquiry
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
