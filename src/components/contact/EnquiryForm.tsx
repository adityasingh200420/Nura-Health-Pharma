"use client";

import { useEffect, useRef } from "react";
import { Mail, Send } from "lucide-react";
import { products } from "@/content/products";
import { site } from "@/content/site";

const roles = ["Doctor", "Chemist / Pharmacy", "Distributor / Stockist", "Hospital", "Other"];

/**
 * No backend: on submit this opens WhatsApp (or the visitor's email app) with the
 * enquiry written out, ready to send. `?product=<slug>` pre-selects a product.
 */
export default function EnquiryForm() {
  const productRef = useRef<HTMLSelectElement>(null);

  // Pre-select the product from ?product=<slug> (read on the client so the page stays static).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    const match = products.find((p) => p.slug === slug);
    if (match && productRef.current) productRef.current.value = match.name;
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Hello ${site.shortName}, I have an enquiry.`,
      `Name: ${data.get("name")}`,
      `I am a: ${data.get("role")}`,
      `Phone: ${data.get("phone")}`,
      data.get("city") ? `City: ${data.get("city")}` : "",
      `Product: ${data.get("product")}`,
      data.get("message") ? `Message: ${data.get("message")}` : "",
    ].filter(Boolean);
    const body = encodeURIComponent(lines.join("\n"));
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "email") {
      const subject = encodeURIComponent(`Enquiry: ${data.get("product")}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    } else {
      window.open(`https://wa.me/${site.whatsapp}?text=${body}`, "_blank", "noopener,noreferrer");
    }
  }

  const field =
    "w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-sm text-brand-ink outline-none transition placeholder:text-muted/60 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10";

  return (
    <form onSubmit={onSubmit} id="enquiry" className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-medium text-brand-navy">
        Full name *
        <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-brand-navy">
        Phone *
        <input name="phone" required type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-brand-navy">
        I am a *
        <select name="role" required defaultValue="" className={field}>
          <option value="" disabled>
            Select
          </option>
          {roles.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-brand-navy">
        City
        <input name="city" autoComplete="address-level2" placeholder="Your city" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-brand-navy sm:col-span-2">
        Product of interest
        <select ref={productRef} name="product" defaultValue="General enquiry" className={field}>
          <option>General enquiry</option>
          {products.map((p) => (
            <option key={p.slug}>{p.name}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-brand-navy sm:col-span-2">
        Message
        <textarea name="message" rows={4} placeholder="How can we help?" className={field} />
      </label>
      <div className="grid gap-3 sm:col-span-2">
        {/* WhatsApp comes first in the DOM, so pressing Enter sends on WhatsApp. */}
        <div className="flex flex-wrap gap-3 sm:flex-row-reverse sm:justify-start">
          <button
            type="submit"
            value="whatsapp"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-7 py-3 font-display text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-red-bright"
          >
            <Send aria-hidden className="size-4" /> Send on WhatsApp
          </button>
          <button
            type="submit"
            value="email"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-line px-5 py-3 font-display text-sm font-semibold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-mist"
          >
            <Mail aria-hidden className="size-4" /> Email instead
          </button>
        </div>
        <p className="text-xs text-muted sm:text-right">Opens WhatsApp or your email app with the message ready to send.</p>
      </div>
    </form>
  );
}
