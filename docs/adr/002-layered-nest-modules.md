# ADR 002: Layered Nest modules

## Status

Accepted

## Decision

Each feature module uses `presentation` → `application` → `infrastructure` folders.

Controllers call use cases only. Use cases call repository ports.

## Consequences

- More folders, clearer tests
- Game math stays in `game-rules`, not `domain/`
