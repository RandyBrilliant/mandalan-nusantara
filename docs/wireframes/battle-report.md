# Wireframe: Battle report

## Layout

```text
[ Outcome: Victory / Defeat / Draw ]
[ Attacker vs Defender summaries ]
[ Unit losses table ]
[ Loot (if any) ]
[ Timestamp ]
```

## API

| Method | Path |
|--------|------|
| GET | `/v1/reports/:id` |
| GET | `/v1/reports` |

## Category

`ReportCategory.BATTLE`

## Use case

`GetBattleReport`
