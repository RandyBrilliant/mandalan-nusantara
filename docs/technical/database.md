# Database design

Schema: [`packages/database/prisma/schema.prisma`](../../packages/database/prisma/schema.prisma)

## Multi-tenancy

Every game entity is scoped by `worldId` (one season/server).

## Key indexes

| Table | Index | Purpose |
|-------|-------|---------|
| `MapTile` | `(worldId, x, y)` unique | Tile lookup |
| `Village` | `(worldId, userId)` | Player villages |
| `BuildQueue` | `(worldId, status, completesAt)` | Worker polling |
| `PlayerRanking` | `(worldId, population)` etc. | Leaderboards |

## Locking

`Village.version` incremented on resource mutations for optimistic concurrency.

## JSON columns

- `MovementQueue.troopSnapshot`
- `Battle.attackerSnapshot` / `defenderSnapshot`
- `Report.body`

## Rankings

`PlayerRanking` table updated by scheduled job (Phase 1). Alternative: materialized view — deferred.

## Migrations

```bash
pnpm --filter @mandalan/database prisma:migrate:dev
```
