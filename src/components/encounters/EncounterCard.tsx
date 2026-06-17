import { ReactNode } from 'react';
import { Encounter } from '@api/types/Encounters';
import { DifficultyBadge } from '@components/encounters/DifficultyBadge';

type EncounterCardProps = {
  encounter: Encounter;
  renderAction?: (encounter: Encounter) => ReactNode;
};

export const EncounterCard = ({ encounter, renderAction }: EncounterCardProps) => {
  return (
    <div className="flex flex-col bg-white shadow-sm border border-slate-300 rounded-xl p-5 h-full">
      <div className="flex justify-between items-start gap-2 mb-3">
        <h3 className="font-bold text-ink text-lg">{encounter.name}</h3>
        <DifficultyBadge difficulty={encounter.difficulty} />
      </div>

      <div className="mb-3">
        <p className="mb-1 font-semibold text-ink text-sm">Party — {encounter.partyName}</p>
        <ul className="text-muted text-sm list-disc list-inside">
          {encounter.members.map((member, index) => (
            <li key={index}>
              {member.name}
              {member.characterClass ? ` · ${member.characterClass}` : ''} (lvl {member.level})
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-3">
        <p className="mb-1 font-semibold text-ink text-sm">Monsters</p>
        <ul className="text-muted text-sm list-disc list-inside">
          {encounter.monsters.map((monster, index) => (
            <li key={index}>
              {monster.quantity}× {monster.name} ({monster.xp} XP)
            </li>
          ))}
        </ul>
      </div>

      <p className="mb-4 text-muted text-sm">Adjusted XP: {encounter.adjustedXp.toLocaleString()}</p>

      <div className="flex gap-2 mt-auto">{renderAction?.(encounter)}</div>
    </div>
  );
};
