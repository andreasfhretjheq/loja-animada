import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";

const WORDS =
  "Acreditamos que roupa é tecnologia vestível — feita com intenção, construída para durar e pensada para quem vive em movimento.";

export function Story() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const tokens = WORDS.split(" ");

  return (
    <section
      id="story"
      ref={ref}
      className="relative mx-auto max-w-5xl px-6 py-32"
    >
      <div className="text-center text-xs uppercase tracking-[0.5em] text-white/40">
        Manifesto
      </div>
      <p className="mt-10 text-center text-3xl font-black leading-tight tracking-tight md:text-5xl">
        {tokens.map((t, i) => (
          <Word
            key={i}
            word={t}
            progress={scrollYProgress}
            start={i / tokens.length}
            end={(i + 1) / tokens.length}
          />
        ))}
      </p>

      <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3">
        {[
          ["01", "Design", "Clean, técnico e funcional — sem excessos."],
          ["02", "Materiais", "Algodão pima, ripstop e malhas recicladas."],
          ["03", "Ética", "Produção responsável e cadeia rastreável."],
        ].map(([n, t, d], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 90 }}
            className="relative"
          >
            <div className="grad-text text-6xl font-black">{n}</div>
            <div className="mt-3 text-xl font-bold text-white">{t}</div>
            <p className="mt-2 text-sm text-white/60">{d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Word({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block pr-2">
      {word}
    </motion.span>
  );
}
