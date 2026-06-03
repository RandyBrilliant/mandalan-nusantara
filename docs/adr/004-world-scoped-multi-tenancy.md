# ADR 004: World-scoped multi-tenancy

## Status

Accepted

## Decision

All game data includes `worldId`. One deployment may host one active world initially.

## Consequences

- Enables future multi-world / season resets
- All queries must filter by `worldId`
