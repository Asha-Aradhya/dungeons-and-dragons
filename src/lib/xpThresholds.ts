export type PartyThresholds = {
  easy: number;
  medium: number;
  hard: number;
  deadly: number;
};

// DMG XP difficulty thresholds per character level (1–4).
const XP_THRESHOLDS: Record<number, PartyThresholds> = {
  1: { easy: 25, medium: 50, hard: 75, deadly: 100 },
  2: { easy: 50, medium: 100, hard: 150, deadly: 200 },
  3: { easy: 75, medium: 150, hard: 225, deadly: 400 },
  4: { easy: 125, medium: 250, hard: 375, deadly: 500 },
};

// Sum each member's per-level thresholds into the party's total thresholds.
export const getPartyThresholds = (characters: { level: number }[]): PartyThresholds =>
  characters.reduce(
    (totals, character) => {
      const levelThresholds = XP_THRESHOLDS[character.level];
      if (!levelThresholds) return totals;
      return {
        easy: totals.easy + levelThresholds.easy,
        medium: totals.medium + levelThresholds.medium,
        hard: totals.hard + levelThresholds.hard,
        deadly: totals.deadly + levelThresholds.deadly,
      };
    },
    { easy: 0, medium: 0, hard: 0, deadly: 0 },
  );
