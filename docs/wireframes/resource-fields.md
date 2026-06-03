# Wireframe: Resource fields

## Layout

5 field slots (Pangan, Kayu, Batu, Logam, Rempah) with level + upgrade button

## Upgrade modal

Current level → target level, cost, duration, [Confirm]

## API

| Method | Path | Schema |
|--------|------|--------|
| POST | `/v1/villages/:id/fields/upgrade` | `upgradeResourceFieldRequestSchema` |

## Use case

`UpgradeResourceField`
