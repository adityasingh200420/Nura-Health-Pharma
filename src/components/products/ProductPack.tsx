import Image from "next/image";
import shield from "@/assets/brand/shield.png";
import { areaBySlug, type Product } from "@/content/products";
import { cn } from "@/lib/cn";

/**
 * Branded pack visual. Shows the real product photo when `product.image` is set,
 * otherwise draws a pack mockup (box or bottle) in the therapy-area colour.
 */
export default function ProductPack({
  product,
  className,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority,
}: {
  product: Product;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (product.image) {
    return (
      <div className={cn("relative aspect-[5/6] w-full", className)}>
        <Image
          src={product.image}
          alt={`${product.name} pack`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain drop-shadow-xl"
        />
      </div>
    );
  }
  const bottle = product.form === "Suspension" || product.form === "Drops";
  return (
    <div className={cn("relative aspect-[5/6] w-full", className)}>
      {bottle ? <Bottle product={product} /> : <Box product={product} />}
    </div>
  );
}

const formLabel: Record<Product["form"], string> = {
  Tablet: "Tablets",
  Capsule: "Capsules",
  Injection: "Injection",
  Suspension: "Oral Suspension",
  Drops: "Oral Drops",
};

function fitSize(text: string, maxWidth: number, max: number) {
  return Math.min(max, maxWidth / (text.length * 0.7));
}

function Box({ product }: { product: Product }) {
  const area = areaBySlug[product.area];
  const id = `box-${product.slug}`;
  const nameSize = fitSize(product.name, 168, 24);
  return (
    <svg viewBox="0 0 300 360" role="img" aria-label={`${product.name} pack`} className="h-full w-full">
      <defs>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f5fb" />
        </linearGradient>
        <linearGradient id={`${id}-swoosh`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5c21a" />
          <stop offset="1" stopColor="#f08a12" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse cx="160" cy="336" rx="112" ry="12" fill="#0d3a8b" opacity="0.22" filter={`url(#${id}-shadow)`} />
      {/* top + side faces */}
      <polygon points="46,74 232,74 268,46 82,46" fill={area.color} opacity="0.55" />
      <polygon points="232,74 268,46 268,300 232,328" fill={area.color} />
      <polygon points="232,74 268,46 268,300 232,328" fill="#000" opacity="0.22" />
      <text
        x="0"
        y="0"
        transform="translate(254 300) rotate(-90)"
        fill="#fff"
        fontSize="13"
        fontWeight="700"
        letterSpacing="1.5"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {product.name}
      </text>
      {/* front face */}
      <rect x="46" y="74" width="186" height="254" fill={`url(#${id}-front)`} />
      <rect x="46" y="74" width="186" height="74" fill={area.color} />
      <path d="M46 140 C 110 112, 170 150, 232 104 L232 124 C 170 168, 110 132, 46 158 Z" fill={`url(#${id}-swoosh)`} />
      <image href={shield.src} x="58" y="84" width="24" height="23" />
      <text x="88" y="101" fill="#fff" fontSize="13" fontWeight="700" style={{ fontFamily: "var(--font-display)" }}>
        NuraHealth
      </text>
      <text
        x="139"
        y="204"
        textAnchor="middle"
        fill="#0d3a8b"
        fontSize={nameSize}
        fontWeight="800"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {product.name}
      </text>
      <rect x="83" y="220" width="112" height="22" rx="11" fill={area.color} opacity="0.12" />
      <text
        x="139"
        y="235"
        textAnchor="middle"
        fill={area.color}
        fontSize="11"
        fontWeight="600"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {formLabel[product.form]}
      </text>
      <text x="139" y="276" textAnchor="middle" fill="#5b6577" fontSize="11" style={{ fontFamily: "var(--font-sans)" }}>
        {product.pack} {product.form === "Injection" ? "Pack" : formLabel[product.form]}
      </text>
      <rect x="46" y="316" width="62" height="12" fill="#d0161f" />
      <rect x="108" y="316" width="62" height="12" fill="#f08a12" />
      <rect x="170" y="316" width="62" height="12" fill="#f5c21a" />
      <text x="139" y="304" textAnchor="middle" fill="#a0a9b8" fontSize="8" letterSpacing="1">
        Rx · WHO-GMP
      </text>
    </svg>
  );
}

function Bottle({ product }: { product: Product }) {
  const area = areaBySlug[product.area];
  const id = `btl-${product.slug}`;
  const drops = product.form === "Drops";
  // Drops come in a slimmer dropper bottle.
  const w = drops ? 118 : 150;
  const x = 150 - w / 2;
  const nameSize = fitSize(product.name, w - 22, 20);
  return (
    <svg viewBox="0 0 300 360" role="img" aria-label={`${product.name} bottle`} className="h-full w-full">
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a2a08" />
          <stop offset="0.35" stopColor="#9a5414" />
          <stop offset="0.6" stopColor="#7a3f0e" />
          <stop offset="1" stopColor="#4a2206" />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#082a66" />
          <stop offset="0.45" stopColor="#1c4fa8" />
          <stop offset="1" stopColor="#082a66" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse cx="150" cy="338" rx={w / 2 + 24} ry="11" fill="#0d3a8b" opacity="0.22" filter={`url(#${id}-shadow)`} />
      {drops ? (
        <>
          <path d="M138 22 h24 v14 q0 6 -6 8 h-12 q-6 -2 -6 -8z" fill={`url(#${id}-cap)`} />
          <rect x="128" y="44" width="44" height="44" rx="6" fill={`url(#${id}-cap)`} />
        </>
      ) : (
        <rect x="112" y="34" width="76" height="52" rx="8" fill={`url(#${id}-cap)`} />
      )}
      {!drops && [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={118 + i * 12} y="40" width="4" height="40" rx="2" fill="#fff" opacity="0.12" />)}
      <rect x="124" y="86" width="52" height="16" fill="#3a1a04" />
      <path
        d={`M${x} 140 q0 -38 ${w / 2 - 26} -38 h52 q${w / 2 - 26} 0 ${w / 2 - 26} 38 v176 q0 14 -14 14 h-${w - 28} q-14 0 -14 -14z`}
        fill={`url(#${id}-glass)`}
      />
      <rect x={x + 10} y="118" width="7" height="190" rx="3.5" fill="#fff" opacity="0.18" />
      {/* label */}
      <rect x={x} y="160" width={w} height="138" fill="#fff" />
      <rect x={x} y="160" width={w} height="34" fill={area.color} />
      <image href={shield.src} x={x + 10} y="167" width="20" height="19" />
      <text x={x + 34} y="182" fill="#fff" fontSize="11" fontWeight="700" style={{ fontFamily: "var(--font-display)" }}>
        NuraHealth
      </text>
      <text
        x="150"
        y="232"
        textAnchor="middle"
        fill="#0d3a8b"
        fontSize={nameSize}
        fontWeight="800"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {product.name}
      </text>
      <text x="150" y="254" textAnchor="middle" fill={area.color} fontSize="10.5" fontWeight="600" style={{ fontFamily: "var(--font-display)" }}>
        {formLabel[product.form]}
      </text>
      <text x="150" y="276" textAnchor="middle" fill="#5b6577" fontSize="11">
        {product.pack}
      </text>
      <rect x={x} y="290" width={w / 3} height="8" fill="#d0161f" />
      <rect x={x + w / 3} y="290" width={w / 3} height="8" fill="#f08a12" />
      <rect x={x + (2 * w) / 3} y="290" width={w / 3} height="8" fill="#f5c21a" />
    </svg>
  );
}
