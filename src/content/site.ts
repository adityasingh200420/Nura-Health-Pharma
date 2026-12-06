/**
 * Company details shown across the site.
 * From the NuraHealth product reminder card, plus address and email confirmed by the company.
 */
export const site = {
  name: "NuraHealth Pharmaceuticals",
  shortName: "NuraHealth",
  tagline: "Committed to Better Health and Better Life.",
  description:
    "NuraHealth Pharmaceuticals markets quality medicines across pain management, gastro care, allergy, nutritional support and antibiotics, manufactured by WHO-GMP certified companies.",
  url: "https://www.nurahealthpharma.com",
  phone: "+91 8279765579",
  phoneHref: "tel:+918279765579",
  /** WhatsApp number (digits only) used by the enquiry form. */
  whatsapp: "918279765579",
  email: "info@nurahealthpharma.com",
  emailHref: "mailto:info@nurahealthpharma.com",
  address: "Saburi Plaza",
  /** Google Maps search for the office. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Saburi+Plaza+Meerut",
  city: "Meerut",
  state: "Uttar Pradesh",
  stateShort: "U.P.",
  country: "India",
  quality: "Manufactured by WHO-GMP Certified Companies",
  productCard: "/downloads/NuraHealth-Product-Reminder-Card.pdf",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
] as const;

/** Editable: mission and vision statements for the About page. */
export const mission =
  "To make dependable, quality medicines accessible to every doctor, pharmacy and patient we serve.";
export const vision =
  "To be a trusted name in Indian healthcare, known for quality, integrity and care in everything we do.";

/** Brand pillars, from the cover of the visual aid, plus our portfolio principle. */
export const values = [
  {
    title: "Quality Assured",
    body: "Stringent quality and safety standards, with every product manufactured by WHO-GMP certified companies.",
    icon: "shield",
  },
  {
    title: "Trusted by Doctors",
    body: "Formulations endorsed by healthcare professionals and chosen for everyday clinical practice.",
    icon: "stethoscope",
  },
  {
    title: "Patient-Centric",
    body: "Focused on compassionate patient care, with forms for adults, children and infants.",
    icon: "heart",
  },
  {
    title: "Rational Formulations",
    body: "Well-established molecules and proven combinations across five therapy areas.",
    icon: "flask",
  },
] as const;
