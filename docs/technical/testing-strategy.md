# Testing strategy

## Pyramid

| Layer | Tool | Scope |
|-------|------|-------|
| Unit | Vitest | `game-rules`, pure use case logic |
| Integration | Jest | Repositories with test DB |
| E2E | Playwright | Critical flows (Phase 2) |

## Coverage targets

- `game-rules`: high coverage on formulas
- API use cases: happy path + resource conflicts
- UI: smoke tests for auth + village hub (Phase 2)

## CI

`pnpm test` runs via Turborepo per package.
