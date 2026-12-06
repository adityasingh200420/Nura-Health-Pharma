import { Bone, Bug, Droplets, Soup, Wind } from "lucide-react";
import type { TherapyArea } from "@/content/products";

const icons = { bone: Bone, soup: Soup, wind: Wind, droplets: Droplets, bug: Bug };

export default function AreaIcon({ icon, className }: { icon: TherapyArea["icon"]; className?: string }) {
  const Icon = icons[icon];
  return <Icon aria-hidden className={className} strokeWidth={1.8} />;
}
