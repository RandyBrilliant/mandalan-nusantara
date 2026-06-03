# Wireframe: Buildings

## Layout

Grid of building slots (Main, Warehouse, Granary, Barracks, …)

## Upgrade flow

Same pattern as resource fields — cost, time, queue slot

## API

| Method | Path | Schema |
|--------|------|--------|
| POST | `/v1/villages/:id/buildings/upgrade` | `upgradeBuildingRequestSchema` |

## Use case

`UpgradeBuilding`
