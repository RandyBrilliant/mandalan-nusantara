# Architecture

## System overview

```text
Browser (apps/web)
       │ HTTPS REST
       ▼
apps/api (NestJS, stateless)
       │
       ├── packages/shared (Zod contracts)
       ├── packages/game-rules (pure logic)
       └── packages/database (Prisma)
              │
              ▼
         PostgreSQL

apps/worker (Phase 1)
       │
       ├── BullMQ ← Redis
       ├── game-rules
       └── database
```

## Package dependency rules

| Package | May import |
|---------|------------|
| `game-rules` | Nothing external |
| `shared` | `zod` only |
| `database` | `@prisma/client` |
| `apps/web` | `shared`, `ui`, `game-rules` (types) |
| `apps/api` | All workspace packages |

Frontend **never** imports Prisma.

## NestJS module layers

```text
presentation/   → controllers, guards
application/    → use cases, transactions
domain/         → entities (or delegate to game-rules)
infrastructure/ → repositories, queues, mail
```

## Deployment (target)

- Web: Vercel
- API: Railway
- Worker: Railway (separate service)
- DB: PostgreSQL · Cache: Redis · CDN: Cloudflare

See [deployment.md](./deployment.md).
