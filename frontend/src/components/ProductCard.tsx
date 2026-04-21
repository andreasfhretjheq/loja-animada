import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Product } from "../types";
import { ProductArt } from "./ProductArt";
import { formatBRL } from "../utils/format";

type Props = {
  product: Product;
  index: number;
  onOpen: (p: Product) => void;
};

// 3D-tilt card: we read the mouse position relative to the card and map it
// to rotation + glossy highlight. Spring-smoothed for that premium feel.
export function ProductCard({ product, index, onOpen }: Props) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 220, damping: 20 });
  const sy = useSpring(my, { stiffness: 220, damping: 20 });
  const rotateX = useTransform(sy, [0, 1], [10, -10]);
  const rotateY = useTransform(sx, [0, 1], [-12, 12]);
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(product)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 90 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur-sm transition-colors hover:border-white/25"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-black/40">
        <motion.div
          style={{
            background: useTransform(
              [glareX, glareY] as never,
              ([x, y]: (string | number)[]) =>
                `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.25), transparent 55%)`,
            ),
          }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        />
        <motion.div
          whileHover={{ scale: 1.06 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <ProductArt image={product.image} size={220} />
        </motion.div>

        <div className="absolute left-3 top-3 flex gap-2">
          {product.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/50">
              {product.category}
            </div>
            <div className="mt-1 text-lg font-bold text-white">
              {product.name}
            </div>
          </div>
          <div className="grad-text shrink-0 text-xl font-black">
            {formatBRL(product.priceCents)}
          </div>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-white/60">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex -space-x-1">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c}
                title={c}
                className="h-4 w-4 rounded-full border border-white/20"
                style={{ background: colorSwatch(c) }}
              />
            ))}
          </div>
          <motion.span
            whileHover={{ x: 4 }}
            className="text-sm font-semibold text-[var(--color-accent)]"
          >
            ver detalhes →
          </motion.span>
        </div>
      </div>
    </motion.button>
  );
}

function colorSwatch(name: string): string {
  const map: Record<string, string> = {
    preto: "#0b0b12",
    branco: "#e5e7eb",
    cinza: "#6b7280",
    roxo: "#7c3aed",
    verde: "#22c55e",
    "verde-neon": "#a3e635",
    "verde-militar": "#4d5d3a",
    "azul-marinho": "#1e3a8a",
    azul: "#3b82f6",
    bege: "#d6b98c",
    "índigo": "#4338ca",
    "único": "#9ca3af",
  };
  return map[name] ?? "#8b5cf6";
}
