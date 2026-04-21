import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag } from "./icons";

type Props = {
  cartCount: number;
  onOpenCart: () => void;
};

export function Header({ cartCount, onOpenCart }: Props) {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 120], [
    "rgba(11,11,18,0)",
    "rgba(11,11,18,0.85)",
  ]);
  const border = useTransform(scrollY, [0, 120], [
    "rgba(255,255,255,0)",
    "rgba(139,92,246,0.25)",
  ]);
  const blur = useTransform(scrollY, [0, 120], ["blur(0px)", "blur(14px)"]);

  return (
    <motion.header
      style={{
        backgroundColor: bg,
        borderColor: border,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
      }}
      className="fixed inset-x-0 top-0 z-40 border-b"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <motion.a
          href="#top"
          className="flex items-center gap-2"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Logo />
          <span className="text-lg font-black tracking-[0.25em] text-white">
            HEXA
          </span>
        </motion.a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
          {[
            ["Drops", "#drops"],
            ["Coleção", "#products"],
            ["Manifesto", "#story"],
            ["Contato", "#newsletter"],
          ].map(([label, href]) => (
            <motion.a
              key={href}
              href={href}
              className="relative transition-colors hover:text-white"
              whileHover="hover"
            >
              {label}
              <motion.span
                className="absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[var(--color-brand-500)] via-[var(--color-accent)] to-[var(--color-accent-2)]"
                initial={{ scaleX: 0 }}
                variants={{ hover: { scaleX: 1 } }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.button
          onClick={onOpenCart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="ring-grad relative flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-white"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Carrinho</span>
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
              className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-accent-2)] px-1 text-[11px] font-bold text-black"
            >
              {cartCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </motion.header>
  );
}

function Logo() {
  return (
    <motion.svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      initial={{ rotate: -20, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 12 }}
    >
      <defs>
        <linearGradient id="hexagrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="50%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      <motion.polygon
        points="20,3 35,12 35,28 20,37 5,28 5,12"
        fill="none"
        stroke="url(#hexagrad)"
        strokeWidth="3"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      <motion.polygon
        points="20,11 28,16 28,24 20,29 12,24 12,16"
        fill="url(#hexagrad)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
        style={{ transformOrigin: "20px 20px" }}
      />
    </motion.svg>
  );
}
