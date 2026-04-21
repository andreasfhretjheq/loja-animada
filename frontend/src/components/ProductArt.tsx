import { motion } from "framer-motion";

// Lightweight, fully-SVG product illustrations. Avoids shipping raster art
// and keeps the bundle small while still looking distinctive per product.
type Props = {
  image: string;
  size?: number;
  className?: string;
};

export function ProductArt({ image, size = 220, className }: Props) {
  const id = `grad-${image}`;
  const palette = paletteFor(image);

  return (
    <motion.svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={className}
      initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette[0]} />
          <stop offset="100%" stopColor={palette[1]} />
        </linearGradient>
        <filter id={`blur-${image}`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="240" height="240" rx="28" fill="#0b0b12" />
      <circle
        cx="60"
        cy="60"
        r="70"
        fill={palette[0]}
        opacity="0.35"
        filter={`url(#blur-${image})`}
      />
      <circle
        cx="190"
        cy="200"
        r="60"
        fill={palette[1]}
        opacity="0.3"
        filter={`url(#blur-${image})`}
      />
      <g transform="translate(40 40)">{shapeFor(image, `url(#${id})`)}</g>
    </motion.svg>
  );
}

function paletteFor(image: string): [string, string] {
  switch (image) {
    case "hoodie-neon":
      return ["#a78bfa", "#22d3ee"];
    case "tee-cyber":
      return ["#22d3ee", "#a78bfa"];
    case "jacket-storm":
      return ["#60a5fa", "#c4b5fd"];
    case "pants-cargo":
      return ["#65a30d", "#facc15"];
    case "sneaker-wave":
      return ["#f472b6", "#22d3ee"];
    case "cap-minimal":
      return ["#e5e7eb", "#a78bfa"];
    case "jeans-raw":
      return ["#6366f1", "#1e3a8a"];
    case "bag-flux":
      return ["#334155", "#22d3ee"];
    default:
      return ["#8b5cf6", "#22d3ee"];
  }
}

function shapeFor(image: string, fill: string) {
  switch (image) {
    case "hoodie-neon":
      return (
        <g fill={fill}>
          <path d="M30 40c0-14 18-24 40-24s40 10 40 24v20c18 6 30 22 30 40v60H0v-60c0-18 12-34 30-40z" />
          <path
            d="M60 30c0-10 8-16 20-16s20 6 20 16v20H60z"
            fill="#0b0b12"
            opacity="0.6"
          />
        </g>
      );
    case "tee-cyber":
      return (
        <g fill={fill}>
          <path d="M0 30 30 10l25 8c8 12 22 12 30 0l25-8 30 20-20 30-15-6v106H35V54L20 60z" />
        </g>
      );
    case "jacket-storm":
      return (
        <g fill={fill}>
          <path d="M20 40 45 12l15 14v124H20z" />
          <path d="M140 40 115 12l-15 14v124h40z" />
          <path d="M60 20h40l5 20v120H55z" fill={fill} opacity="0.85" />
          <rect x="78" y="40" width="4" height="110" fill="#0b0b12" />
        </g>
      );
    case "pants-cargo":
      return (
        <g fill={fill}>
          <path d="M20 0h120l-10 160h-40l-10-110-10 110H30z" />
          <rect x="35" y="70" width="30" height="30" rx="4" fill="#0b0b12" opacity="0.4" />
          <rect x="95" y="70" width="30" height="30" rx="4" fill="#0b0b12" opacity="0.4" />
        </g>
      );
    case "sneaker-wave":
      return (
        <g fill={fill}>
          <path d="M10 100c0-14 18-22 40-22l30-28c20-10 44-6 60 10l20 12c14 4 20 14 20 24v16c0 10-8 18-18 18H20c-6 0-10-4-10-10z" />
          <path d="M20 120h140v14H20z" fill="#0b0b12" opacity="0.6" />
        </g>
      );
    case "cap-minimal":
      return (
        <g fill={fill}>
          <path d="M20 90c0-40 30-70 70-70s70 30 70 70v4H20z" />
          <path d="M0 94h160v20H0z" fill={fill} opacity="0.8" />
          <circle cx="80" cy="70" r="8" fill="#0b0b12" />
        </g>
      );
    case "jeans-raw":
      return (
        <g fill={fill}>
          <path d="M30 0h100l-6 160h-36l-8-100-8 100H36z" />
          <path d="M30 0h100v16H30z" fill="#0b0b12" opacity="0.5" />
        </g>
      );
    case "bag-flux":
      return (
        <g fill={fill}>
          <path d="M20 40h120v120H20z" />
          <path
            d="M55 40v-10c0-14 11-22 25-22s25 8 25 22v10"
            fill="none"
            stroke={fill}
            strokeWidth="6"
          />
          <rect x="60" y="80" width="40" height="8" rx="4" fill="#0b0b12" opacity="0.4" />
        </g>
      );
    default:
      return <circle cx="80" cy="80" r="60" fill={fill} />;
  }
}
