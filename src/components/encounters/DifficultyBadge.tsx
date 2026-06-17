import { DifficultyRating } from '@hooks/useEncounterCalculator';

const STYLES: Record<DifficultyRating, string> = {
  None: 'bg-slate-100 text-muted',
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-orange-100 text-orange-700',
  Deadly: 'bg-red-100 text-red-700',
  Overwhelming: 'bg-red-200 text-red-800',
};

export const DifficultyBadge = ({ difficulty }: { difficulty: DifficultyRating }) => (
  <span className={`inline-flex items-center px-3 py-1 rounded-lg font-bold text-sm ${STYLES[difficulty]}`}>
    {difficulty === 'None' ? '—' : difficulty}
  </span>
);
