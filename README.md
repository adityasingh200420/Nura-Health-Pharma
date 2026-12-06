# NuraHealth Pharmaceuticals website

Marketing site for NuraHealth Pharmaceuticals (nurahealthpharma.com). There is no backend: every page is static HTML built by Next.js.

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS v4, `lucide-react` icons, Poppins + Inter via `next/font`

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, all routes prerendered
```

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero carousel, stats, about, therapy areas, product tabs, visual aid carousel, quality, product card download, contact CTA |
| `/about` | Our story (25-year timeline), principles, how we work, mission and vision, portfolio at a glance |
| `/products` | Full catalogue with search, therapy area and dosage form filters |
| `/products/[slug]` | One page per product (16), with composition, indications, visual aid and related products |
| `/quality` | WHO-GMP explainer, dosage forms |
| `/contact` | Phone, email, office address with directions, and an enquiry form that opens WhatsApp or email with the message filled in |

## Editing content

Almost all text lives in two files:

- `src/content/site.ts` holds the company name, tagline, phone, WhatsApp, email, address, nav, mission, vision and values.
- `src/content/products.ts` holds therapy areas and all 16 products (composition, pack, indications, tagline, visual aid).

**Add a product photo:** put the file in `public/images/products/`, then set `image: "/images/products/<file>.png"` on the product. The photo then replaces the drawn pack mockup everywhere. Use a transparent PNG or WebP of about 1000 px.

**Visual aid slides** are in `public/images/visual-aids/`, exported from the designer's visual aid PDF.
**Product card PDF** is served from `public/downloads/NuraHealth-Product-Reminder-Card.pdf`.

## Folder structure

```
src/
  app/                 routes, layout, sitemap, robots, icons, OG image
  components/
    layout/            TopBar, Header (mega menu), Footer, PageHero, ContactCTA
    home/              home page sections
    products/          ProductCard, ProductPack (SVG mockup), ProductExplorer
    contact/           EnquiryForm
    ui/                Button, Container, SectionHeading, Logo, Wave, AreaIcon
  content/             site.ts, products.ts
  assets/              logo and images imported by components
public/
  downloads/           product card PDF
  images/              visual aids, product photos
```

Brand colours are defined as Tailwind tokens in `src/app/globals.css` (`brand-red`, `brand-navy`, `brand-gold` and so on). They were sampled from the product reminder card.

## Deploy: Vercel + GoDaddy domain

1. Push this repo to GitHub.
2. On vercel.com, choose **Add New → Project**, import the repo and deploy. No settings are needed.
3. In Vercel, open **Project → Settings → Domains** and add `nurahealthpharma.com` with "Redirect apex domains to www" ticked. `www.nurahealthpharma.com` is the primary address and matches `site.url`.
4. In GoDaddy, open **My Products → Domain → DNS**, then add the records Vercel shows. Usually that is an `A` record for `@` and a `CNAME` for `www`. Delete any old GoDaddy "Parked" `A` record for `@`.
5. Wait for DNS to propagate. Vercel issues the HTTPS certificate on its own.

## Before go-live

- [ ] Review the mission and vision text in `src/content/site.ts`.
- [ ] Confirm `experienceYears` and the `story` chapters in `src/content/site.ts`.
- [ ] Decide whether the visual aid slides, which contain clinical claims, should be public or for HCPs only.
