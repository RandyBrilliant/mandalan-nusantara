# Wireframe: Barracks / troops

## Layout

Unit list with available count | [Train] per type

## Train modal

Quantity selector, cost, duration → adds to train queue

## API

| Method | Path | Schema |
|--------|------|--------|
| POST | `/v1/villages/:id/troops/train` | `trainTroopsRequestSchema` |

## Use case

`TrainTroops`
