import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "./icons";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError("Digite um email válido.");
      return;
    }
    setError(null);
    setSent(true);
    setEmail("");
  };

  return (
    <section
      id="newsletter"
      className="relative mx-auto max-w-5xl px-6 pb-32 pt-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        className="ring-grad relative overflow-hidden rounded-3xl bg-gradient-to-br from-black via-black to-[var(--color-brand-900)]/60 p-10 md:p-16"
      >
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[conic-gradient(from_0deg,var(--color-brand-600),var(--color-accent),var(--color-accent-2),var(--color-brand-600))] opacity-20 blur-3xl"
        />
        <div className="relative">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">
            Fique por dentro
          </div>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
            Receba o próximo <span className="grad-text">drop</span> primeiro.
          </h2>
          <p className="mt-4 max-w-xl text-white/60">
            Assine a newsletter e ganhe 10% OFF na primeira compra. Sem spam,
            prometido.
          </p>

          <form
            onSubmit={submit}
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-white placeholder-white/40 outline-none backdrop-blur transition focus:border-[var(--color-accent)]"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="glow inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-brand-600)] to-[var(--color-accent)] px-7 py-3.5 text-sm font-bold text-white"
            >
              Assinar <ArrowRight className="h-4 w-4" />
            </motion.button>
          </form>
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 text-sm text-[var(--color-accent-2)]"
              >
                {error}
              </motion.div>
            )}
            {sent && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 text-sm text-[var(--color-accent)]"
              >
                Pronto! Verifique sua caixa de entrada.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
