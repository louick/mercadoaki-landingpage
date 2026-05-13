# MercadoAki — Landing Page

Landing page de venda do MercadoAki para lojistas.

## Rodar

```bash
cd /home/louick/projects/mercadoaki-landing
pnpm install   # ou npm install
pnpm dev       # abre em http://localhost:3010
```

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS v4
- Server Component (zero JS no cliente, performance máxima)

## Estrutura

```
app/
  layout.tsx     # root layout + metadata + fonte
  page.tsx       # landing inteira (hero, features, pricing, faq, CTA)
  globals.css    # tokens da marca + animações
public/
  logo.png       # logo do MercadoAki
```

## Editar copy / cores

- Copy: tudo em `app/page.tsx` (constantes `NAV`, `STATS`, `FEATURES`, `STEPS`, `PLANS`, `FAQ`).
- Cores: variáveis `--brand-*` em `app/globals.css`.
