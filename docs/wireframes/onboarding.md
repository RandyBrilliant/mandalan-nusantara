# Wireframe: Faction onboarding

## Flow

Login → Faction grid (6 cards) → Village name → Confirm → Village hub

## Faction card

```text
[ Emblem ]
Faction name
Focus line
Bonus summary
[ Select ]
```

## API

| Method | Path | Schema |
|--------|------|--------|
| POST | `/v1/onboarding/faction` | `selectFactionRequestSchema` |

## Use case

`SelectFactionAndCreateVillage`
