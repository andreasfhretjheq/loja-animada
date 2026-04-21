# HEXA — loja animada

Loja de roupas fictícia com foco em animações imersivas e um backend
intencionalmente minimalista e seguro.

- **Backend:** Go 1.23, apenas stdlib, hardening embutido (security headers,
  CORS por allowlist, rate limit por IP, validação e limites de body).
- **Frontend:** React 19 + Vite + TypeScript, Tailwind v4, Framer Motion 12,
  canvas particles e ilustrações 100% SVG.

## Estrutura

```
backend/   API em Go (stdlib)
frontend/  SPA React animada
```

## Rodando localmente

### Backend

```bash
cd backend
go run .
# http://localhost:8080
```

Variáveis úteis:

- `PORT` (padrão `8080`)
- `ALLOWED_ORIGINS` (padrão `http://localhost:5173,http://127.0.0.1:5173`)

Testes:

```bash
cd backend
go test ./...
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# http://localhost:5173
```

Build e lint:

```bash
npm run lint
npm run build
```

A SPA também funciona sem o backend — há um catálogo de fallback equivalente
ao seed em memória do Go.

## Animações em destaque

- Hero com revelação palavra a palavra (spring + 3D rotateX), parallax no
  scroll e produtos flutuantes que respondem ao mouse.
- Partículas conectadas em canvas (desabilitadas com `prefers-reduced-motion`).
- Cards de produto com tilt 3D e glare reativos ao cursor.
- Grade de produtos com layout animation e filtro por categoria com pill
  deslizante (`layoutId`).
- Texto do manifesto com opacidade controlada por progresso de scroll.
- Carrinho lateral com `AnimatePresence`, reordenação com `layout`,
  confirmação animada de pedido e checkout integrado à API.
- Transições suaves em todo lugar: hover, tap, scroll reveal, modais e
  progress bar fixo no topo.

## Segurança

- `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options:
  DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  `Permissions-Policy`.
- CORS restrito por allowlist vinda de `ALLOWED_ORIGINS`.
- Rate limit em memória (token bucket por IP, GC automático).
- `http.MaxBytesReader` para todos os corpos + timeouts de leitura/escrita.
- `json.Decoder` com `DisallowUnknownFields` no checkout.
- Validação estrita (email, tamanhos, quantidades, caracteres de controle).
- Comparação em tempo constante para lookup por ID (`crypto/subtle`).
- Zero dependências externas no backend — supply-chain mínima.
