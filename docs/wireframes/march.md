# Wireframe: March / attack

## Flow

Select target tile → Choose march type → Select troops → Confirm → ETA shown

## API

| Method | Path | Schema |
|--------|------|--------|
| POST | `/v1/marches` | `launchMarchRequestSchema` |

Header: `Idempotency-Key`

## Use case

`LaunchMarch`
