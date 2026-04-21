import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Product } from "../types";
import { ProductArt } from "./ProductArt";
import { formatBRL } from "../utils/format";
import { Close, Plus } from "./icons";

type Props = {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product, size: string, color: string) => void;
};

export function ProductModal({ product, onClose, onAdd }: Props) {
  const [size, setSize] = useState<string>(product?.sizes[0] ?? "");
  const [color, setColor] = useState<string>(product?.colors[0] ?? "");
  // Reset selection when a different product is opened. This follows the
  // "adjust state during render on prop change" pattern recommended by React
  // instead of using a useEffect with setState.
  const [prevProductId, setPrevProductId] = useState(product?.id);
  if (product && product.id !== prevProductId) {
    setPrevProductId(product.id);
    setSize(product.sizes[0] ?? "");
    setColor(product.colors[0] ?? "");
  }

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-10 backdrop-blur"
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
            className="ring-grad relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl bg-[var(--color-ink)] shadow-2xl md:grid-cols-2"
          >
            <button
              aria-label="Fechar"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/40 p-2 text-white/70 backdrop-blur hover:text-white"
            >
              <Close className="h-4 w-4" />
            </button>

            <div className="relative flex items-center justify-center bg-gradient-to-br from-[var(--color-brand-900)]/50 to-black p-10">
              <motion.div
                initial={{ rotate: -8, scale: 0.9 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 140 }}
              >
                <ProductArt image={product.image} size={320} />
              </motion.div>
            </div>

            <div className="flex flex-col p-8">
              <div className="text-xs uppercase tracking-[0.4em] text-white/50">
                {product.category}
              </div>
              <h3 className="mt-2 text-3xl font-black text-white">
                {product.name}
              </h3>
              <div className="grad-text mt-2 text-3xl font-black">
                {formatBRL(product.priceCents)}
              </div>
              <p className="mt-4 text-sm text-white/70">{product.description}</p>

              <div className="mt-6">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-white/50">
                  Cor
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <motion.button
                      key={c}
                      onClick={() => setColor(c)}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        color === c
                          ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-white"
                          : "border-white/15 text-white/70 hover:border-white/40"
                      }`}
                    >
                      {c}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-white/50">
                  Tamanho
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <motion.button
                      key={s}
                      onClick={() => setSize(s)}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      className={`min-w-[2.5rem] rounded-lg border px-3 py-1.5 text-xs font-bold uppercase transition ${
                        size === s
                          ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-white"
                          : "border-white/15 text-white/70 hover:border-white/40"
                      }`}
                    >
                      {s}
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.button
                onClick={() => {
                  onAdd(product, size, color);
                  onClose();
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glow mt-8 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-brand-600)] via-[var(--color-brand-500)] to-[var(--color-accent)] px-6 py-4 text-sm font-black uppercase tracking-widest text-white"
              >
                <Plus className="h-4 w-4" />
                Adicionar ao carrinho
              </motion.button>

              <div className="mt-4 flex items-center justify-between text-[11px] text-white/50">
                <span>Estoque: {product.stock} unidades</span>
                <span className="flex gap-1">
                  {product.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-2 py-0.5 uppercase tracking-widest"
                    >
                      {t}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
