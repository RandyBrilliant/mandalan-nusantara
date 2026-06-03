# API conventions

## Base URL

`/v1` prefix for all game endpoints (Phase 1).

## Authentication

`Authorization: Bearer <accessToken>`

## Pagination

`?page=1&limit=20` — response:

```json
{ "data": [], "meta": { "page": 1, "limit": 20, "total": 0 } }
```

## Errors

See `ApiErrorBody` in `@mandalan/shared`.

## Idempotency

`Idempotency-Key` header on queue-creating POSTs (build, train, march).

## Contracts

Request/response shapes defined as Zod schemas in `packages/shared/src/schemas/`.
