import { ReactNode } from 'react';
import { Party } from '@api/types/Parties';
import { getPartyThresholds } from '@lib/xpThresholds';

type PartyCardProps = {
  party: Party;
  renderAction?: (party: Party) => ReactNode;
  selectable?: boolean;
  selected?: boolean;
};

export const PartyCard = ({ party, renderAction, selectable, selected }: PartyCardProps) => {
  const thresholds = getPartyThresholds(party.members);

  return (
    <div
      className={`flex flex-col bg-white shadow-sm border rounded-xl p-5 h-full ${
        selected ? 'border-brand ring-2 ring-brand-soft' : selectable ? 'border-slate-300 hover:border-brand' : 'border-slate-300'
      }`}
    >
      <div className="flex justify-between items-start gap-2 mb-3">
        <h3 className="font-bold text-ink text-lg">{party.name}</h3>
        {selectable && selected && (
          <span aria-hidden="true" className="font-bold text-brand text-lg">
            ✓
          </span>
        )}
      </div>

      <ul className="mb-4 text-muted text-sm list-disc list-inside">
        {party.members.map((member, index) => (
          <li key={index}>
            {member.name}
            {member.characterClass ? ` · ${member.characterClass}` : ''} (lvl {member.level})
          </li>
        ))}
      </ul>

      <div className="mb-4 pt-3 border-t border-line">
        <p className="mb-1 font-semibold text-ink text-xs">Difficulty thresholds (XP)</p>
        <div className="gap-x-4 gap-y-0.5 grid grid-cols-2 text-muted text-xs">
          <span>
            Easy <b className="text-ink">{thresholds.easy}</b>
          </span>
          <span>
            Medium <b className="text-ink">{thresholds.medium}</b>
          </span>
          <span>
            Hard <b className="text-ink">{thresholds.hard}</b>
          </span>
          <span>
            Deadly <b className="text-ink">{thresholds.deadly}</b>
          </span>
        </div>
      </div>

      {renderAction && <div className="flex gap-2 mt-auto">{renderAction(party)}</div>}
    </div>
  );
};
