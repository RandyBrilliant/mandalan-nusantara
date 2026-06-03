# Deployment

## MVP target

| Component | Platform |
|-----------|----------|
| `apps/web` | Vercel |
| `apps/api` | Railway |
| `apps/worker` | Railway (separate service) |
| PostgreSQL | Railway / managed |
| Redis | Railway / Upstash |
| Assets | Cloudflare R2 (Phase 2) |

## Environment

Copy variables from `.env.example` into each platform's secret store.

## Build

```bash
pnpm install
pnpm db:generate
pnpm build
```

## Migrations

Run `prisma migrate deploy` in API deploy step before starting new replicas.
