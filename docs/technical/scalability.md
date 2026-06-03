# Scalability

## MVP

- Single `World` per deployment
- Stateless `apps/api` behind load balancer
- Redis + BullMQ for async jobs
- Map queries by viewport `(worldId, minX, maxX, minY, maxY)` with composite index

## Growth

| Stage | Action |
|-------|--------|
| More players | Scale API replicas; scale worker replicas |
| DB pressure | PgBouncer; read replica for map/rankings |
| Hot paths | Redis cache for tile chunks |
| Seasons | `World.status` lifecycle; archive + new world |

## Data design

- `worldId` on all game tables
- Optimistic locking: `Village.version`
- Idempotent jobs: `jobId` + `idempotencyKey` on queues
- Immutable battle snapshots in JSON

## Anti-patterns

- Loading full 401×401 map in one query
- Running combat math in controllers
- Double-processing queue jobs without idempotency
