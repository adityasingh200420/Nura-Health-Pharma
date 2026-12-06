/**
 * Company details shown across the site.
 * From the NuraHealth product reminder card, plus address and email confirmed by the company.
 */
export const site = {
  name: "NuraHealth Pharmaceuticals",
  shortName: "NuraHealth",
  tagline: "Committed to Better Health and Better Life.",
  description:
    "NuraHealth Pharmaceuticals, Meerut: 16 everyday medicines for pain, gastro care, allergy, nutritional support and infections, each manufactured by a WHO-GMP certified company.",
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
  "To give every doctor and chemist we serve a dependable range of everyday medicines: made to WHO-GMP standards, clearly explained and easy to source.";
export const vision =
  "To become one of India's most trusted names in everyday therapy, known for quality that does not vary from one batch to the next.";

/** Years of experience the team brings from the pharmaceutical trade. Shown on Home and About. */
export const experienceYears = 25;

/** "Our story" chapters on the About page, told in order. */
export const story = [
  {
    label: "The beginning",
    title: `${experienceYears} years in the field`,
    body: `Our story did not begin with a brand. It began with ${experienceYears} years of work in the pharmaceutical trade: visiting clinics, supplying chemists and learning, one prescription at a time, what it takes for a medicine to earn a doctor's trust.`,
  },
  {
    label: "The lesson",
    title: "Consistency matters most",
    body: "Those years taught us something simple. Doctors want a medicine that works the same way every time. Chemists want brands they can stock with confidence. And patients just want to feel better, sooner.",
  },
  {
    label: "The start",
    title: "NuraHealth is born",
    body: "NuraHealth Pharmaceuticals is that experience, put to work. We built a focused range around the conditions doctors treat every day, and made one rule non-negotiable: every product is manufactured by a WHO-GMP certified company.",
  },
  {
    label: "Today",
    title: "16 brands, five therapy areas",
    body: "From Saburi Plaza, Meerut, we offer 16 brands across pain and inflammation, gastro care, allergy, nutritional support and antibiotics, in tablets, capsules, injections, suspensions and drops.",
  },
  {
    label: "Tomorrow",
    title: "Better health, better life",
    body: "Our range will grow, but the standard will not change. Every new product has to pass the same test: will it lead to better health for the patient who takes it?",
  },
] as const;

/** "How we work" steps on the About page. */
export const howWeWork = [
  {
    title: "Choose proven formulations",
    body: "We select molecules and combinations with an established place in everyday practice.",
  },
  {
    title: "Manufacture to WHO-GMP",
    body: "Production is entrusted only to WHO-GMP certified companies, with documented controls on every batch.",
  },
  {
    title: "Inform prescribers",
    body: "Doctors get clear product information through visual aids, a one-page product card and this website.",
  },
  {
    title: "Stay within reach",
    body: "Doctors, chemists and distributors can reach our Meerut team directly by phone, WhatsApp or email.",
  },
] as const;

/** Brand pillars, from the cover of the visual aid, plus our portfolio principle. */
export const values = [
  {
    title: "Quality Assured",
    body: "Every product is made by a WHO-GMP certified company, under documented controls for materials, processes and testing.",
    icon: "shield",
  },
  {
    title: "Trusted by Doctors",
    body: "Our range is built on molecules doctors already know and prescribe, with clear composition and indications for every brand.",
    icon: "stethoscope",
  },
  {
    title: "Patient-Centric",
    body: "Forms that suit the patient: mouth-dissolving tablets, a mango-flavoured paediatric suspension, infant drops and injections.",
    icon: "heart",
  },
  {
    title: "Rational Formulations",
    body: "Established combinations such as aceclofenac with paracetamol, and pantoprazole with domperidone SR.",
    icon: "flask",
  },
] as const;
