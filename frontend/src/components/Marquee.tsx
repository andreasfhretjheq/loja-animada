import { Sparkle } from "./icons";

const words = [
  "free shipping 48h",
  "drop outono 2026",
  "edição limitada",
  "devolução grátis em 30 dias",
  "tecidos premium",
  "pagamento seguro com pix",
];

export function Marquee() {
  const items = [...words, ...words];
  return (
    <div
      id="drops"
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-[var(--color-brand-900)]/40 via-transparent to-[var(--color-brand-900)]/40 py-5"
    >
      <div className="marquee">
        {items.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-3 whitespace-nowrap text-sm font-bold uppercase tracking-[0.35em] text-white/70"
          >
            {w}
            <Sparkle className="h-3 w-3 text-[var(--color-accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
