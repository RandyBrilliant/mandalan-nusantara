# World, NPC & battle

## Map (MVP)

- Size: **401 × 401**
- Tiles: Plains, Forest, Mountain, River, Coast, Swamp, Ruins

## NPC

- Bandit Camp (early)
- Pirate Camp (mid)
- Ancient Ruins (loot)

## Battle formula

```text
Attack  = Σ(count × attack × bonuses)
Defense = Σ(count × defense × bonuses)
```

Modifiers: terrain, wall, faction, morale.

Implementation: [`packages/game-rules/src/combat.ts`](../../packages/game-rules/src/combat.ts)
