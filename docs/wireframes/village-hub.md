# Wireframe: Village hub

## Layout

```text
[ Header: village name | resources bar ]
[ Building grid ]     [ Queue panel ]
[ Quick links: Fields | Barracks | Map ]
```

## Resources bar

Pangan, Kayu, Batu, Logam, Rempah with current / capacity

## API

| Method | Path |
|--------|------|
| GET | `/v1/villages/:id` |
| GET | `/v1/villages/:id/queues` |

## State

- Server: TanStack Query `['village', id]`
- UI: Zustand `villageUi` (selected building)

## Use case

`GetVillageOverview`
