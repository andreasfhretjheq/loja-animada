// Fallback catalog used when the API is unreachable so the landing page
// still showcases the animations standalone. Mirrors the Go backend seed.
import type { Product } from "../types";

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "p-hoodie-neon",
    name: "Hoodie Neon Glow",
    description:
      "Moletom oversized com estampa holográfica reativa à luz UV.",
    priceCents: 24990,
    category: "Moletons",
    image: "hoodie-neon",
    colors: ["preto", "roxo", "verde"],
    sizes: ["P", "M", "G", "GG"],
    tags: ["novo", "tendência"],
    stock: 42,
  },
  {
    id: "p-tee-cyber",
    name: "Camiseta Cyber Future",
    description:
      "Camiseta 100% algodão pima com estampa metalizada e costura reforçada.",
    priceCents: 12990,
    category: "Camisetas",
    image: "tee-cyber",
    colors: ["preto", "branco", "cinza"],
    sizes: ["P", "M", "G", "GG"],
    tags: ["best-seller"],
    stock: 128,
  },
  {
    id: "p-jacket-storm",
    name: "Jaqueta Storm Shell",
    description:
      "Jaqueta técnica impermeável com selagem nas costuras e capuz ajustável.",
    priceCents: 54990,
    category: "Jaquetas",
    image: "jacket-storm",
    colors: ["preto", "azul-marinho"],
    sizes: ["M", "G", "GG"],
    tags: ["premium"],
    stock: 18,
  },
  {
    id: "p-pants-cargo",
    name: "Calça Cargo Tactical",
    description:
      "Calça cargo com bolsos reforçados, tecido ripstop e ajuste ergonômico.",
    priceCents: 29990,
    category: "Calças",
    image: "pants-cargo",
    colors: ["verde-militar", "bege", "preto"],
    sizes: ["38", "40", "42", "44", "46"],
    tags: ["tendência"],
    stock: 64,
  },
  {
    id: "p-sneaker-wave",
    name: "Tênis Wave Runner",
    description:
      "Tênis com entressola de espuma EVA e cabedal em malha respirável.",
    priceCents: 39990,
    category: "Calçados",
    image: "sneaker-wave",
    colors: ["branco", "preto", "verde-neon"],
    sizes: ["38", "39", "40", "41", "42", "43"],
    tags: ["novo"],
    stock: 55,
  },
  {
    id: "p-cap-minimal",
    name: "Boné Minimal Logo",
    description:
      "Boné dad hat de algodão escovado com logo bordado discretamente.",
    priceCents: 8990,
    category: "Acessórios",
    image: "cap-minimal",
    colors: ["preto", "bege", "azul"],
    sizes: ["único"],
    tags: ["best-seller"],
    stock: 210,
  },
  {
    id: "p-jeans-raw",
    name: "Jeans Raw Selvedge",
    description:
      "Jeans selvedge 14oz com acabamento cru, resistente e de modelagem reta.",
    priceCents: 34990,
    category: "Calças",
    image: "jeans-raw",
    colors: ["índigo"],
    sizes: ["38", "40", "42", "44"],
    tags: ["premium"],
    stock: 33,
  },
  {
    id: "p-bag-flux",
    name: "Mochila Flux Tech",
    description:
      "Mochila com compartimento acolchoado para notebook 15\" e saída USB.",
    priceCents: 27990,
    category: "Acessórios",
    image: "bag-flux",
    colors: ["preto", "cinza"],
    sizes: ["único"],
    tags: ["novo"],
    stock: 40,
  },
];
