import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowRight, Sparkle } from "./icons";
import { ProductArt } from "./ProductArt";

const HEADLINE = "Vista o futuro.".split(" ");
const SUBLINE = "Peças técnicas, design limpo, entrega em 48h.".split(" ");

export function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const blobShift = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // Mouse-tracked parallax on the floating products.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const tiltX1 = useTransform(sx, [-0.5, 0.5], [-20, 20]);
  const tiltY1 = useTransform(sy, [-0.5, 0.5], [-20, 20]);
  const tiltX2 = useTransform(sx, [-0.5, 0.5], [25, -25]);
  const tiltY2 = useTransform(sy, [-0.5, 0.5], [20, -20]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      {/* Animated background blobs */}
      <motion.div
        style={{ y: blobShift }}
        className="pointer-events-none absolute -left-20 top-10 h-[480px] w-[480px] rounded-full bg-[var(--color-brand-700)] opacity-40 blur-3xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ y: y2 }}
        className="pointer-events-none absolute -right-24 top-40 h-[520px] w-[520px] rounded-full bg-[var(--color-accent)] opacity-20 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ y: y3 }}
        className="pointer-events-none absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-[var(--color-accent-2)] opacity-20 blur-3xl"
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div style={{ y: y1 }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="ring-grad inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/80"
          >
            <Sparkle className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            Drop Outono · edição limitada
          </motion.span>

          <h1 className="mt-6 text-6xl font-black leading-[0.95] tracking-tight md:text-8xl">
            {HEADLINE.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block pr-4"
                initial={{ y: 80, opacity: 0, rotateX: -30 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{
                  delay: 0.2 + i * 0.12,
                  type: "spring",
                  stiffness: 100,
                  damping: 14,
                }}
              >
                <span className={i === 1 ? "grad-text" : "text-white"}>
                  {word}
                </span>
              </motion.span>
            ))}
          </h1>

          <p className="mt-6 max-w-lg text-lg text-white/70">
            {SUBLINE.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block pr-1.5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.04 }}
              >
                {word}
              </motion.span>
            ))}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="glow group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-brand-600)] via-[var(--color-brand-500)] to-[var(--color-accent)] px-7 py-3.5 text-sm font-bold text-white"
            >
              Explorar a coleção
              <motion.span
                className="inline-flex"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </motion.a>
            <a
              href="#story"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              Nosso manifesto
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-6"
          >
            {[
              ["10k+", "clientes"],
              ["48h", "entrega"],
              ["4.9★", "avaliação"],
            ].map(([a, b]) => (
              <div key={b}>
                <div className="text-2xl font-black text-white">{a}</div>
                <div className="text-xs uppercase tracking-widest text-white/50">
                  {b}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative h-[420px] md:h-[560px]">
          <motion.div
            style={{ x: tiltX1, y: tiltY1 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="ring-grad rounded-[32px] bg-white/5 p-6 backdrop-blur"
            >
              <ProductArt image="hoodie-neon" size={280} />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: tiltX2, y: tiltY2 }}
            className="absolute -left-2 top-6"
          >
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl bg-white/5 p-4 shadow-2xl backdrop-blur"
            >
              <ProductArt image="sneaker-wave" size={140} />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: tiltX1, y: tiltY2 }}
            className="absolute -right-4 bottom-4"
          >
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [5, -3, 5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl bg-white/5 p-4 shadow-2xl backdrop-blur"
            >
              <ProductArt image="cap-minimal" size={120} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-white/40"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          role para descobrir ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
