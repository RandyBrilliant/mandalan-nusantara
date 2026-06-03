# ADR 001: Monorepo and packages

## Status

Accepted

## Context

Multiple apps (web, api, worker, admin) share types, DB schema, and game rules.

## Decision

Use **pnpm workspaces + Turborepo** with packages:

- `database`, `game-rules`, `shared`, `ui`, `eslint-config`, `tsconfig`

## Consequences

- Single PR can update API contract + schema + rules together
- Requires discipline on package boundaries (see ADR 002)
