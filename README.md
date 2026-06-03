# Mandalan Nusantara

Browser-based multiplayer strategy game inspired by Travian-style MMORTS, set in alternate-history Nusantara.

## Monorepo structure

| Path | Description |
|------|-------------|
| [`apps/web`](apps/web) | Next.js player client |
| [`apps/api`](apps/api) | NestJS REST API |
| [`apps/worker`](apps/worker) | BullMQ consumers (Phase 1) |
| [`apps/admin`](apps/admin) | Admin panel (Phase 2) |
| [`packages/database`](packages/database) | Prisma schema & client |
| [`packages/game-rules`](packages/game-rules) | Pure game formulas & balance |
| [`packages/shared`](packages/shared) | Zod API contracts & env |
| [`packages/ui`](packages/ui) | Shared UI (Phase 1) |

## Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io) 9+
- Docker (Postgres, Redis, Mailhog)

## Quick start

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:generate
pnpm dev
```

- Web: http://localhost:3000
- API: http://localhost:3001
- Mailhog UI: http://localhost:8025

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start web + API |
| `pnpm build` | Build all packages |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm test` | Run tests |
| `pnpm db:validate` | Validate Prisma schema |

## Documentation

- [Game design](docs/gdd/00-overview.md)
- [Architecture](docs/technical/architecture.md)
- [Coding standards](docs/technical/coding-standards.md)
- [Roadmap](docs/roadmap/phases.md)
- [Phase 1 plan](docs/roadmap/phase-1-implementation.md)

## Phase status

**Phase 0 (current):** Monorepo, schema, docs, Docker, CI — no gameplay APIs yet.
