# Relatórios IA — Fundação do Frontend

Base inicial do SaaS de relatórios com IA. Esta fase cobre o setup do front-end com Vite + React, Tailwind, lint/format e esqueleto de rotas, já preparado para integração com Supabase, Stripe e paywall nas próximas etapas.

## Requisitos

- Node.js LTS (>= 20)
- pnpm 10+
- Conta na Vercel, Supabase e Stripe (configuração ocorrerá em fases futuras)

## Como rodar localmente

```bash
pnpm install
pnpm dev
```

Scripts úteis:

- `pnpm build` — gera o bundle de produção
- `pnpm lint` / `pnpm lint:fix` — verifica ou corrige problemas de lint
- `pnpm format` / `pnpm format:check` — formata os arquivos com Prettier

## Estrutura de pastas

```
src/
  app/
    guards/
    providers/
    routes/
  modules/              # reservado para features (projects, reports, billing, ...)
  shared/
    icons/
    layout/
    ui/
    utils/
```

## Próximos passos sugeridos

1. Configurar Supabase (esquema, políticas RLS e funções) — Fase 2.
2. Integrar Stripe para produtos, checkout e webhooks — Fase 3.
3. Implementar autenticação real com Supabase Auth e finalizar o App Shell — Fase 4.

Cada fase deve seguir o checklist de DoD descrito no roteiro geral.
