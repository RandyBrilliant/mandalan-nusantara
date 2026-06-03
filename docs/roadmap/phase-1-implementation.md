# Phase 1 implementation order

## 1. API foundation

- Config module (`parseEnv` from `@mandalan/shared`)
- Logger, global exception filter, validation pipe
- `GET /health`, `GET /ready`

## 2. Auth module

```
apps/api/src/modules/auth/
  presentation/
  application/
  infrastructure/
```

- Argon2, JWT access + refresh
- Schemas: `registerRequestSchema`, `loginRequestSchema`

## 3. Onboarding

- `SelectFactionUseCase` — create village on `World`
- Seed resource fields + buildings

## 4. Worker + queues

- `apps/worker` BullMQ setup
- Handlers: resource tick, build complete, train complete, march arrive, battle resolve

## 5. Village loop

- Upgrade field/building use cases
- `UpgradeResourceFieldRequest`, `TrainTroopsRequest`

## 6. Map

- Viewport API: `mapViewportQuerySchema`
- Web: `features/map/`

## 7. Combat

- March → battle → `BattleReport`
- Use `calcAttackPower` / `calcDefensePower`

## 8. Reports & rankings

- Report inbox, leaderboard endpoints

## Frontend features

| Feature | Path |
|---------|------|
| Auth | `features/auth/` |
| Onboarding | `features/onboarding/` |
| Village | `features/village/` |
| Map | `features/map/` |
| Battle | `features/battle/` |
