import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--color-ink)]"
        >
          <motion.svg
            width="80"
            height="80"
            viewBox="0 0 40 40"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <defs>
              <linearGradient id="loadgrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            <motion.polygon
              points="20,3 35,12 35,28 20,37 5,28 5,12"
              fill="none"
              stroke="url(#loadgrad)"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.svg>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-xs uppercase tracking-[0.5em] text-white/50"
          >
            HEXA · carregando
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
