/**
 * Product catalogue, copied from the NuraHealth product reminder card (16 products).
 *
 * To add a product photo: drop the file in /public/images/products/
 * and set `image: "/images/products/<file>"` on the product below.
 * Taglines and visual aid slides come from the visual aid PDF (Nura Health 30 09 2026).
 */

export type DosageForm = "Tablet" | "Capsule" | "Injection" | "Suspension" | "Drops";

export type TherapyAreaSlug =
  | "pain-inflammation"
  | "gastro-care"
  | "allergy-steroid"
  | "nutritional-support"
  | "antibiotics";

export type TherapyArea = {
  slug: TherapyAreaSlug;
  name: string;
  summary: string;
  /** Accent colour used for chips, pack stripes and icons. */
  color: string;
  icon: "bone" | "soup" | "wind" | "droplets" | "bug";
};

export type Product = {
  slug: string;
  name: string;
  area: TherapyAreaSlug;
  form: DosageForm;
  pack: string;
  composition: string;
  indications: string;
  image?: string;
  /** One-line positioning from the product's visual aid slide. */
  tagline?: string;
  /** Slide from the visual aid (Nura Health 30 09 2026.pdf), in /public/images/visual-aids. */
  visualAid?: string;
  featured?: boolean;
};

export const therapyAreas: TherapyArea[] = [
  {
    slug: "pain-inflammation",
    name: "Pain & Inflammation",
    summary:
      "Aceclofenac, mefenamic acid and diclofenac formulations for post-operative, dental, musculoskeletal and menstrual pain, plus a paediatric suspension for fever.",
    color: "#C8161F",
    icon: "bone",
  },
  {
    slug: "gastro-care",
    name: "Gastro Care",
    summary:
      "Pantoprazole with domperidone SR, ondansetron in tablet and injection forms, an alginate antacid and digestive drops for infants.",
    color: "#0F8F7E",
    icon: "soup",
  },
  {
    slug: "allergy-steroid",
    name: "Allergy & Steroid",
    summary:
      "Levocetirizine with montelukast for allergic rhinitis and asthma, and deflazacort for inflammatory conditions.",
    color: "#1C62C3",
    icon: "wind",
  },
  {
    slug: "nutritional-support",
    name: "Nutritional Support",
    summary: "Methylcobalamin injections in 500 mcg and 1500 mcg strengths for vitamin B12 deficiency and neuropathy.",
    color: "#D9770B",
    icon: "droplets",
  },
  {
    slug: "antibiotics",
    name: "Antibiotics",
    summary:
      "Cefpodoxime, and amoxycillin with clavulanic acid, for respiratory, ENT, urinary, skin and dental infections.",
    color: "#5B45B8",
    icon: "bug",
  },
];

export const products: Product[] = [
  // Pain and inflammation
  {
    slug: "nuragesic-sp",
    name: "NURAGESIC-SP",
    area: "pain-inflammation",
    form: "Tablet",
    pack: "10×10",
    composition: "Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg",
    indications: "Post-operative and dental pain with swelling",
    tagline: "Resolves inflammation, alleviates pain",
    visualAid: "/images/visual-aids/nuragesic-sp.webp",
    featured: true,
  },
  {
    slug: "nuragesic-p",
    name: "NURAGESIC-P",
    area: "pain-inflammation",
    form: "Tablet",
    pack: "10×10",
    composition: "Aceclofenac 100 mg + Paracetamol 325 mg",
    indications: "Arthritis, back pain, musculoskeletal pain",
    tagline: "Targets pain, restores comfort",
    visualAid: "/images/visual-aids/nuragesic-p.webp",
  },
  {
    slug: "nuragesic-aq",
    name: "NURAGESIC-AQ",
    area: "pain-inflammation",
    form: "Injection",
    pack: "1×5",
    composition: "Diclofenac Sodium 75 mg/1 ml",
    indications: "Acute pain, post-operative pain, renal colic",
    tagline: "Rapid relief from pain and inflammation",
    visualAid: "/images/visual-aids/nuragesic-aq.webp",
  },
  {
    slug: "nuramol-mf",
    name: "NURAMOL-MF",
    area: "pain-inflammation",
    form: "Tablet",
    pack: "10×10",
    composition: "Mefenamic Acid 500 mg + Paracetamol 325 mg",
    indications: "Dysmenorrhoea, fever with body ache",
    tagline: "Synergistic antipyretic and analgesic action",
    visualAid: "/images/visual-aids/nuramol-mf.webp",
  },
  {
    slug: "nuramol-mf-250",
    name: "NURAMOL-MF 250",
    area: "pain-inflammation",
    form: "Suspension",
    pack: "60 ml",
    composition: "Mefenamic Acid 100 mg + Paracetamol 250 mg per 5 ml",
    indications: "Fever and pain in children",
    tagline: "Fever and pain relief for children, in Alphonso mango flavour",
    visualAid: "/images/visual-aids/nuramol-mf-250.webp",
  },
  // Gastro care
  {
    slug: "nurazole-dsr",
    name: "NURAZOLE-DSR",
    area: "gastro-care",
    form: "Capsule",
    pack: "10×10",
    composition: "Pantoprazole 40 mg + Domperidone 30 mg SR",
    indications: "GERD, acid reflux, gastritis, dyspepsia",
    tagline: "Relief from acidity, back to comfort",
    visualAid: "/images/visual-aids/nurazole-dsr.webp",
    featured: true,
  },
  {
    slug: "nuseacare-md",
    name: "NUSEACARE-MD",
    area: "gastro-care",
    form: "Tablet",
    pack: "10×10",
    composition: "Ondansetron 4 mg Mouth Dissolving",
    indications: "Nausea and vomiting, gastroenteritis",
    tagline: "Mouth dissolving tablet for quick antiemetic action",
    visualAid: "/images/visual-aids/nuseacare.webp",
  },
  {
    slug: "nuseacare-inj",
    name: "NUSEACARE INJ",
    area: "gastro-care",
    form: "Injection",
    pack: "1×10",
    composition: "Ondansetron 4 mg/2 ml",
    indications: "Post-operative and chemotherapy vomiting",
    tagline: "Easy snap-break ampoule for nausea and vomiting",
    visualAid: "/images/visual-aids/nuseacare.webp",
  },
  {
    slug: "nuraraft",
    name: "NURARAFT",
    area: "gastro-care",
    form: "Suspension",
    pack: "200 ml",
    composition: "Sodium Alginate 250 mg + Sodium Bicarbonate 133.5 mg + Calcium Carbonate 80 mg",
    indications: "Heartburn, acid reflux, indigestion",
    featured: true,
  },
  {
    slug: "nurapeptin",
    name: "NURAPEPTIN",
    area: "gastro-care",
    form: "Drops",
    pack: "15 ml",
    composition:
      "Alpha Amylase 20 mg + Papain 10 mg + Dill Oil 2 mg + Anise Oil 2 mg + Caraway Oil 2 mg per ml",
    indications: "Indigestion, bloating and colic in infants",
  },
  // Allergy and steroid
  {
    slug: "nurakast-l",
    name: "NURAKAST-L",
    area: "allergy-steroid",
    form: "Tablet",
    pack: "1×10",
    composition: "Levocetirizine 5 mg + Montelukast 10 mg",
    indications: "Allergic rhinitis, allergic asthma",
    featured: true,
  },
  {
    slug: "nuracort-6",
    name: "NURACORT-6",
    area: "allergy-steroid",
    form: "Tablet",
    pack: "10×10",
    composition: "Deflazacort 6 mg",
    indications: "Asthma, allergic and inflammatory conditions",
  },
  // Nutritional support
  {
    slug: "nuracobal-inj",
    name: "NURACOBAL INJ",
    area: "nutritional-support",
    form: "Injection",
    pack: "1×5",
    composition: "Methylcobalamin 500 mcg/ml",
    indications: "Vitamin B12 deficiency, neuropathy",
    tagline: "Active vitamin B12 for nerve health",
    visualAid: "/images/visual-aids/nuracobal.webp",
  },
  {
    slug: "nuracobal-od-inj",
    name: "NURACOBAL-OD INJ",
    area: "nutritional-support",
    form: "Injection",
    pack: "1×5",
    composition: "Methylcobalamin 1500 mcg/ml",
    indications: "Diabetic and peripheral neuropathy",
    tagline: "Restore nerve health, replenish vitamin B12",
    visualAid: "/images/visual-aids/nuracobal.webp",
    featured: true,
  },
  // Antibiotics
  {
    slug: "nurapod-200",
    name: "NURAPOD-200",
    area: "antibiotics",
    form: "Tablet",
    pack: "10×10",
    composition: "Cefpodoxime 200 mg",
    indications: "Respiratory, ENT, urinary and skin infections",
    tagline: "Powerful protection against bacterial infections",
    visualAid: "/images/visual-aids/nurapod-200.webp",
  },
  {
    slug: "nuramox-cv-625",
    name: "NURAMOX-CV 625",
    area: "antibiotics",
    form: "Tablet",
    pack: "10×10",
    composition: "Amoxycillin 500 mg + Clavulanic Acid 125 mg",
    indications: "Respiratory, ENT, urinary, dental infections",
    tagline: "Trusted cover for common infections",
    visualAid: "/images/visual-aids/nuramox-cv-625.webp",
    featured: true,
  },
];

export const areaBySlug = Object.fromEntries(therapyAreas.map((a) => [a.slug, a])) as Record<
  TherapyAreaSlug,
  TherapyArea
>;

export const productsInArea = (slug: TherapyAreaSlug) => products.filter((p) => p.area === slug);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const dosageForms: DosageForm[] = ["Tablet", "Capsule", "Injection", "Suspension", "Drops"];

export const catalogueStats = {
  products: products.length,
  areas: therapyAreas.length,
  forms: new Set(products.map((p) => p.form)).size,
};
