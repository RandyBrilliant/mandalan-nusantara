import type { FactionId } from './enums.js';

export interface UnitLine {
  troopType: string;
  count: number;
  attack: number;
  defense: number;
}

export interface CombatModifiers {
  terrainAttackMultiplier?: number;
  terrainDefenseMultiplier?: number;
  wallDefenseMultiplier?: number;
  factionAttackMultiplier?: number;
  factionDefenseMultiplier?: number;
  moraleMultiplier?: number;
}

/**
 * Attack power = Σ(unit count × attack stat × bonuses).
 * @see docs/gdd/03-world-npc-battle.md
 */
export function calcAttackPower(units: UnitLine[], modifiers: CombatModifiers = {}): number {
  const base = units.reduce((sum, u) => sum + u.count * u.attack, 0);
  const mult =
    (modifiers.terrainAttackMultiplier ?? 1) *
    (modifiers.factionAttackMultiplier ?? 1) *
    (modifiers.moraleMultiplier ?? 1);
  return Math.floor(base * mult);
}

/**
 * Defense power = Σ(unit count × defense stat × bonuses).
 */
export function calcDefensePower(units: UnitLine[], modifiers: CombatModifiers = {}): number {
  const base = units.reduce((sum, u) => sum + u.count * u.defense, 0);
  const mult =
    (modifiers.terrainDefenseMultiplier ?? 1) *
    (modifiers.wallDefenseMultiplier ?? 1) *
    (modifiers.factionDefenseMultiplier ?? 1) *
    (modifiers.moraleMultiplier ?? 1);
  return Math.floor(base * mult);
}

/** Placeholder battle outcome until Phase 1 balancing. */
export function resolveBattleWinner(
  attackPower: number,
  defensePower: number,
): 'attacker' | 'defender' | 'draw' {
  if (attackPower > defensePower) return 'attacker';
  if (defensePower > attackPower) return 'defender';
  return 'draw';
}

export type { FactionId };
