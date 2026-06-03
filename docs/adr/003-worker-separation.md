# ADR 003: Worker separation

## Status

Accepted

## Decision

BullMQ consumers run in `apps/worker`, not inside `apps/api`.

## Consequences

- Scale API and workers independently
- Deploy worker before enabling new job types
