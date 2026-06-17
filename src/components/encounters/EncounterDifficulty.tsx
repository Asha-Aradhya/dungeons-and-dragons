import { DifficultyBadge } from '@components/encounters/DifficultyBadge';
import { DifficultyRating, useEncounterCalculator } from '@hooks/useEncounterCalculator';

// The calculator's full result shape — derived from the hook so this stays in sync with it.
type EncounterCalculation = ReturnType<typeof useEncounterCalculator>;

const DESCRIPTIONS: Record<DifficultyRating, string> = {
  None: 'Pick a party and add monsters to see the difficulty.',
  Easy: 'A light warm-up for this party.',
  Medium: 'A fair challenge.',
  Hard: 'A tough fight.',
  Deadly: 'Could prove lethal.',
  Overwhelming: 'Far beyond what this party can handle.',
};

const THRESHOLD_ROWS = [
  { key: 'easy', label: 'Easy', color: 'bg-green-500' },
  { key: 'medium', label: 'Medium', color: 'bg-amber-500' },
  { key: 'hard', label: 'Hard', color: 'bg-orange-500' },
  { key: 'deadly', label: 'Deadly', color: 'bg-red-500' },
] as const;

type EncounterDifficultyProps = {
  calc: EncounterCalculation;
  monsterCount: number;
  canSave: boolean;
  isSaving: boolean;
  onSave: () => void;
};

export const EncounterDifficulty = ({ calc, monsterCount, canSave, isSaving, onSave }: EncounterDifficultyProps) => (
  <div className="bg-white mt-6 p-5 border border-slate-300 rounded-xl">
    <div className="bg-brand-soft mb-4 px-4 py-3 rounded-lg text-brand-ink text-sm">
      Raw monster XP: <b>{calc.rawMonsterXP}</b> · {monsterCount}{' '}
      {monsterCount === 1 ? 'monster' : 'monsters'} · multiplier ×{calc.multiplier} → Adjusted XP:{' '}
      <b>{calc.adjustedXP}</b>
    </div>

    <div className="items-center gap-4 grid grid-cols-1 sm:grid-cols-2">
      <div className="bg-canvas p-4 border border-line rounded-xl">
        <p className="mb-2 font-bold text-ink text-sm">Party thresholds</p>
        {THRESHOLD_ROWS.map((row) => (
          <div key={row.key} className="flex justify-between my-1.5 text-sm">
            <span className="flex items-center gap-2">
              <span className={`inline-block rounded-full w-2 h-2 ${row.color}`} />
              {row.label}
            </span>
            <span>{calc.partyThresholds[row.key]} XP</span>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="mb-2 text-muted text-sm">Difficulty</p>
        <DifficultyBadge difficulty={calc.difficulty} />
        <p className="mt-2 text-muted text-sm">{DESCRIPTIONS[calc.difficulty]}</p>
      </div>
    </div>

    <div className="flex justify-end mt-5">
      <button
        type="button"
        onClick={onSave}
        disabled={!canSave || isSaving}
        className="bg-brand hover:bg-brand-ink disabled:opacity-50 px-5 py-2 rounded-lg font-medium text-white"
      >
        {isSaving ? 'Saving…' : 'Save encounter'}
      </button>
    </div>
  </div>
);
