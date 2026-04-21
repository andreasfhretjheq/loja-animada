import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { CartItem } from "../types";
import { api } from "../api";
import { formatBRL } from "../utils/format";
import { Close, Minus, Plus, Lock } from "./icons";
import { ProductArt } from "./ProductArt";

type Props = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, size: string, color: string, qty: number) => void;
  onRemove: (id: string, size: string, color: string) => void;
  onClear: () => void;
};

type FormState = { name: string; email: string; address: string; zipCode: string };

export function Cart({ open, items, onClose, onUpdateQty, onRemove, onClear }: Props) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    address: "",
    zipCode: "",
  });
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<{
    id: string;
    total: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const total = items.reduce(
    (acc, it) => acc + it.product.priceCents * it.quantity,
    0,
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.checkout({
        items: items.map((it) => ({
          productId: it.product.id,
          quantity: it.quantity,
          size: it.size,
          color: it.color,
        })),
        name: form.name,
        email: form.email,
        address: form.address,
        zipCode: form.zipCode,
      });
      setOrder({ id: res.orderId, total: res.totalCents });
      onClear();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível finalizar o pedido. Tente novamente.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrinho"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[var(--color-ink)]/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <div className="text-xs uppercase tracking-[0.4em] text-white/50">
                  Seu carrinho
                </div>
                <div className="mt-1 text-xl font-black">
                  {items.length} {items.length === 1 ? "item" : "itens"}
                </div>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                transition={{ type: "spring", stiffness: 260 }}
                className="rounded-full border border-white/10 p-2 text-white/70 hover:text-white"
                aria-label="Fechar carrinho"
              >
                <Close className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {order ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 220 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-brand-600)] to-[var(--color-accent)]"
                  >
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 12l5 5L20 6" />
                    </svg>
                  </motion.div>
                  <h3 className="mt-6 text-2xl font-black">Pedido confirmado!</h3>
                  <p className="mt-2 text-sm text-white/60">
                    Código: <span className="font-mono text-white">{order.id}</span>
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    Total: <span className="grad-text font-bold">{formatBRL(order.total)}</span>
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    onClick={() => {
                      setOrder(null);
                      onClose();
                    }}
                    className="mt-8 rounded-full bg-white/10 px-6 py-3 text-sm font-bold"
                  >
                    Continuar comprando
                  </motion.button>
                </motion.div>
              ) : items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center text-white/50"
                >
                  <div className="text-5xl">🛒</div>
                  <p className="mt-4">Seu carrinho está vazio.</p>
                  <p className="mt-1 text-xs">Adicione algumas peças estilosas.</p>
                </motion.div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map((it) => (
                      <motion.li
                        key={`${it.product.id}-${it.size}-${it.color}`}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 80 }}
                        className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-black/40">
                          <ProductArt image={it.product.image} size={80} />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-bold">
                                {it.product.name}
                              </div>
                              <div className="text-xs text-white/50">
                                {it.size} · {it.color}
                              </div>
                            </div>
                            <button
                              aria-label="Remover"
                              onClick={() =>
                                onRemove(it.product.id, it.size, it.color)
                              }
                              className="text-white/40 hover:text-white"
                            >
                              <Close className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 px-1 py-1">
                              <button
                                aria-label="Diminuir"
                                onClick={() =>
                                  onUpdateQty(
                                    it.product.id,
                                    it.size,
                                    it.color,
                                    Math.max(1, it.quantity - 1),
                                  )
                                }
                                className="rounded-full p-1 hover:bg-white/10"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center text-sm font-bold">
                                {it.quantity}
                              </span>
                              <button
                                aria-label="Aumentar"
                                onClick={() =>
                                  onUpdateQty(
                                    it.product.id,
                                    it.size,
                                    it.color,
                                    it.quantity + 1,
                                  )
                                }
                                className="rounded-full p-1 hover:bg-white/10"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <div className="grad-text text-sm font-black">
                              {formatBRL(it.product.priceCents * it.quantity)}
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}

              {!order && items.length > 0 && (
                <form onSubmit={submit} className="mt-6 space-y-3">
                  <FormField
                    label="Nome"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                  />
                  <FormField
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />
                  <FormField
                    label="Endereço"
                    value={form.address}
                    onChange={(v) => setForm({ ...form, address: v })}
                  />
                  <FormField
                    label="CEP"
                    value={form.zipCode}
                    onChange={(v) => setForm({ ...form, zipCode: v })}
                  />
                  {error && (
                    <div className="rounded-xl border border-[var(--color-accent-2)]/30 bg-[var(--color-accent-2)]/10 p-3 text-xs text-[var(--color-accent-2)]">
                      {error}
                    </div>
                  )}
                </form>
              )}
            </div>

            {!order && items.length > 0 && (
              <div className="border-t border-white/10 bg-black/40 px-6 py-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm text-white/60">Total</span>
                  <span className="grad-text text-2xl font-black">
                    {formatBRL(total)}
                  </span>
                </div>
                <motion.button
                  form=""
                  onClick={submit}
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="glow flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-brand-600)] via-[var(--color-brand-500)] to-[var(--color-accent)] px-6 py-4 text-sm font-black uppercase tracking-widest text-white disabled:opacity-60"
                >
                  {loading ? (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                    />
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      Finalizar compra
                    </>
                  )}
                </motion.button>
                <p className="mt-3 text-center text-[11px] text-white/40">
                  Pagamento seguro · dados criptografados
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function FormField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-white/50">
        {label}
      </span>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition focus:border-[var(--color-accent)]"
      />
    </label>
  );
}
