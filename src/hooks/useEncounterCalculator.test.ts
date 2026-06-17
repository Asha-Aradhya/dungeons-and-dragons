import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useEncounterCalculator } from './useEncounterCalculator';

const calculate = (characters: { level: number }[], monsters: { xp: number }[]) =>
  renderHook(() => useEncounterCalculator(characters, monsters)).result.current;

const monstersOf = (count: number, xp = 10) => Array.from({ length: count }, () => ({ xp }));

// A party of four level-2 characters → thresholds easy 200, medium 400, hard 600, deadly 800.
const levelTwoParty = [{ level: 2 }, { level: 2 }, { level: 2 }, { level: 2 }];

describe('useEncounterCalculator', () => {
  describe('party thresholds', () => {
    it('uses the level 1 thresholds', () => {
      expect(calculate([{ level: 1 }], [{ xp: 10 }]).partyThresholds).toEqual({
        easy: 25,
        medium: 50,
        hard: 75,
        deadly: 100,
      });
    });

    it('uses the level 2 thresholds', () => {
      expect(calculate([{ level: 2 }], [{ xp: 10 }]).partyThresholds).toEqual({
        easy: 50,
        medium: 100,
        hard: 150,
        deadly: 200,
      });
    });

    it('uses the level 3 thresholds', () => {
      expect(calculate([{ level: 3 }], [{ xp: 10 }]).partyThresholds).toEqual({
        easy: 75,
        medium: 150,
        hard: 225,
        deadly: 400,
      });
    });

    it('uses the level 4 thresholds', () => {
      expect(calculate([{ level: 4 }], [{ xp: 10 }]).partyThresholds).toEqual({
        easy: 125,
        medium: 250,
        hard: 375,
        deadly: 500,
      });
    });

    it('sums thresholds across a mixed-level party', () => {
      expect(calculate([{ level: 2 }, { level: 3 }], [{ xp: 10 }]).partyThresholds).toEqual({
        easy: 125,
        medium: 250,
        hard: 375,
        deadly: 600,
      });
    });

    it('excludes characters above level 4', () => {
      expect(calculate([{ level: 5 }], [{ xp: 10 }]).partyThresholds).toEqual({
        easy: 0,
        medium: 0,
        hard: 0,
        deadly: 0,
      });
    });
  });

  describe('encounter multiplier', () => {
    it('applies ×1 for 1 monster', () => {
      const result = calculate([{ level: 1 }], monstersOf(1));
      expect(result.multiplier).toBe(1);
      expect(result.adjustedXP).toBe(10);
    });

    it('applies ×1.5 for 2 monsters', () => {
      const result = calculate([{ level: 1 }], monstersOf(2));
      expect(result.multiplier).toBe(1.5);
      expect(result.adjustedXP).toBe(30);
    });

    it('applies ×2 for 4 monsters', () => {
      const result = calculate([{ level: 1 }], monstersOf(4));
      expect(result.multiplier).toBe(2);
      expect(result.adjustedXP).toBe(80);
    });

    it('applies ×2.5 for 8 monsters', () => {
      const result = calculate([{ level: 1 }], monstersOf(8));
      expect(result.multiplier).toBe(2.5);
      expect(result.adjustedXP).toBe(200);
    });

    it('applies ×3 for 12 monsters', () => {
      const result = calculate([{ level: 1 }], monstersOf(12));
      expect(result.multiplier).toBe(3);
      expect(result.adjustedXP).toBe(360);
    });

    it('applies ×4 for 16 monsters', () => {
      const result = calculate([{ level: 1 }], monstersOf(16));
      expect(result.multiplier).toBe(4);
      expect(result.adjustedXP).toBe(640);
    });
  });

  describe('difficulty', () => {
    it('is None when a party has no monsters', () => {
      expect(calculate(levelTwoParty, []).difficulty).toBe('None');
    });

    it('is None when there are monsters but no party', () => {
      expect(calculate([], [{ xp: 100 }]).difficulty).toBe('None');
    });

    it('is Easy below the easy threshold', () => {
      expect(calculate(levelTwoParty, [{ xp: 100 }]).difficulty).toBe('Easy');
    });

    it('is Medium at the easy threshold', () => {
      expect(calculate(levelTwoParty, [{ xp: 300 }]).difficulty).toBe('Medium');
    });

    it('is Hard at the medium threshold', () => {
      expect(calculate(levelTwoParty, [{ xp: 500 }]).difficulty).toBe('Hard');
    });

    it('is Deadly at the hard threshold', () => {
      expect(calculate(levelTwoParty, [{ xp: 700 }]).difficulty).toBe('Deadly');
    });

    it('is Overwhelming at the deadly threshold', () => {
      expect(calculate(levelTwoParty, [{ xp: 900 }]).difficulty).toBe('Overwhelming');
    });
  });
});
