# ADR 005: Idempotent game jobs

## Status

Accepted

## Decision

Queue rows store `jobId` (UUID) and optional `idempotencyKey`. Workers check completion before side effects.

## Consequences

- Safe retries on Redis/BullMQ at-least-once delivery
- Clients should send `Idempotency-Key` on POST
