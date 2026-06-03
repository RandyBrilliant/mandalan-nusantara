import { describe, expect, it } from 'vitest';
import { calcAttackPower, calcDefensePower, resolveBattleWinner } from './combat.js';

describe('combat', () => {
  it('calculates attack power from unit lines', () => {
    const power = calcAttackPower([
      { troopType: 'INFANTRY', count: 10, attack: 5, defense: 3 },
    ]);
    expect(power).toBe(50);
  });

  it('applies defense modifiers', () => {
    const power = calcDefensePower(
      [{ troopType: 'INFANTRY', count: 10, attack: 5, defense: 4 }],
      { wallDefenseMultiplier: 1.5 },
    );
    expect(power).toBe(60);
  });

  it('resolves winner', () => {
    expect(resolveBattleWinner(100, 50)).toBe('attacker');
    expect(resolveBattleWinner(50, 100)).toBe('defender');
    expect(resolveBattleWinner(50, 50)).toBe('draw');
  });
});
