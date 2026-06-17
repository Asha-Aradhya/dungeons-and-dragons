import { useMemo } from 'react';
import { getPartyThresholds } from '@lib/xpThresholds';

const ENCOUNTER_MULTIPLIERS = [
  { max: 1, multiplier: 1 },
  { max: 2, multiplier: 1.5 },
  { max: 6, multiplier: 2 },
  { max: 10, multiplier: 2.5 },
  { max: 14, multiplier: 3 },
  { max: Infinity, multiplier: 4 },
] as const;

type Character = {
  level: number;
};

type Monster = {
  xp: number;
};

export type DifficultyRating = 'None' | 'Easy' | 'Medium' | 'Hard' | 'Deadly' | 'Overwhelming';

export function useEncounterCalculator(characters: Character[], monsters: Monster[]) {
  return useMemo(() => {
    const partyThresholds = getPartyThresholds(characters);

    // Nothing to rate without both a party and monsters — return a neutral result.
    if (characters.length === 0 || monsters.length === 0) {
      return { partyThresholds, rawMonsterXP: 0, adjustedXP: 0, multiplier: 1, difficulty: 'None' as const };
    }

    const rawMonsterXP = monsters.reduce((sum, monster) => sum + monster.xp, 0);

    const multiplier = ENCOUNTER_MULTIPLIERS.find((m) => monsters.length <= m.max)?.multiplier ?? 4;
    const adjustedXP = rawMonsterXP * multiplier;

    let difficulty: DifficultyRating;
    if (adjustedXP < partyThresholds.easy) {
      difficulty = 'Easy';
    } else if (adjustedXP < partyThresholds.medium) {
      difficulty = 'Medium';
    } else if (adjustedXP < partyThresholds.hard) {
      difficulty = 'Hard';
    } else if (adjustedXP < partyThresholds.deadly) {
      difficulty = 'Deadly';
    } else {
      difficulty = 'Overwhelming';
    }

    return {
      partyThresholds,
      rawMonsterXP,
      adjustedXP,
      multiplier,
      difficulty,
    };
  }, [characters, monsters]);
}
