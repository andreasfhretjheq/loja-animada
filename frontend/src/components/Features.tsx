import { motion } from "framer-motion";
import { Lock, Refresh, Shield, Truck } from "./icons";

const features = [
  {
    icon: Truck,
    title: "Entrega em 48h",
    desc: "Frete expresso para capitais e em até 5 dias para todo o país.",
  },
  {
    icon: Refresh,
    title: "Troca grátis",
    desc: "30 dias para trocar sem perguntas. Sem letras miúdas.",
  },
  {
    icon: Lock,
    title: "Pagamento seguro",
    desc: "Pix, cartão com tokenização e checkout criptografado de ponta a ponta.",
  },
  {
    icon: Shield,
    title: "Qualidade garantida",
    desc: "Tecidos selecionados e controle de qualidade peça a peça.",
  },
];

export function Features() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 100 }}
              whileHover={{ y: -6 }}
              className="ring-grad group relative overflow-hidden rounded-2xl bg-white/[0.03] p-6 backdrop-blur-sm"
            >
              <motion.div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--color-brand-600)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
              />
              <Icon className="h-7 w-7 text-[var(--color-accent)]" />
              <h3 className="mt-4 text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-white/60">{f.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
