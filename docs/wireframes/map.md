# Wireframe: World map

## Layout

```text
[ Coords | Filters ]
[ Canvas tile grid — viewport loaded ]
[ Village/NPC tooltip on hover ]
[ Send troops ] [ Scout ]
```

## Interaction

- Pan/zoom (mobile: pinch)
- Click tile → target panel

## API

| Method | Path | Schema |
|--------|------|--------|
| GET | `/v1/worlds/:worldId/map` | `mapViewportQuerySchema` |

## State

- Viewport bounds in Zustand `mapUi`
- Tiles cached per viewport key in TanStack Query

## Use case

`GetMapViewport`
