# Coding standards

## TypeScript

- Strict mode enabled via `@mandalan/tsconfig`
- No `any` without justification
- Prefer `interface` for object shapes; `type` for unions

## Naming

- Files: `kebab-case.ts`
- Classes: `PascalCase`
- Functions/variables: `camelCase`
- DB enums: `SCREAMING_SNAKE` in Prisma

## NestJS

- One use case per user action (`UpgradeBuildingUseCase`)
- Controllers < 50 lines; delegate to use cases
- Repository interfaces in `application/ports/`

## Frontend

- Feature folders under `apps/web/src/features/<name>/`
- Server state: TanStack Query (Phase 1)
- Client UI state: Zustand slices

## Errors

Use `ErrorCode` from `@mandalan/shared` and return:

```json
{ "code": "INSUFFICIENT_RESOURCES", "message": "...", "requestId": "..." }
```

## PR checklist

- [ ] Lint + typecheck pass
- [ ] Game logic only in `game-rules`
- [ ] New API fields added to Zod in `shared`
- [ ] Migrations for schema changes
