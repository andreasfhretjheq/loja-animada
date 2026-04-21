export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/60 px-6 py-12 text-sm text-white/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-4">
        <div>
          <div className="text-lg font-black tracking-[0.25em] text-white">
            HEXA
          </div>
          <p className="mt-3 text-xs text-white/50">
            Roupas técnicas para quem vive em movimento.
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-white/70">
            Loja
          </div>
          <ul className="space-y-2">
            <li>Novidades</li>
            <li>Moletons</li>
            <li>Camisetas</li>
            <li>Calçados</li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-white/70">
            Ajuda
          </div>
          <ul className="space-y-2">
            <li>Trocas e devoluções</li>
            <li>Entrega</li>
            <li>Guia de tamanhos</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-white/70">
            Social
          </div>
          <ul className="space-y-2">
            <li>Instagram</li>
            <li>TikTok</li>
            <li>YouTube</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row">
        <div>© {new Date().getFullYear()} HEXA — todos os direitos reservados.</div>
        <div>
          Backend em <span className="text-white/60">Go</span> · frontend em{" "}
          <span className="text-white/60">React + Framer Motion</span>.
        </div>
      </div>
    </footer>
  );
}
