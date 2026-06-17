import { useEffect, useMemo, useRef, useState } from 'react';
import { Party } from '@api/types/Parties';
import { PartyCard } from '@components/parties/PartyCard';

type PartyPickerProps = {
  parties: Party[];
  isLoading: boolean;
  selectedParty: Party | null;
  onChoose: (party: Party) => void;
  onCreateClick: () => void;
};

export const PartyPicker = ({ parties, isLoading, selectedParty, onChoose, onCreateClick }: PartyPickerProps) => {
  const [search, setSearch] = useState('');

  const visibleParties = useMemo(
    () => parties.filter((party) => party.name.toLowerCase().includes(search.toLowerCase())),
    [parties, search],
  );

  // The selected party (e.g. an edited encounter's frozen snapshot) may not be in the live
  // list — keep it shown and highlighted so what drives the difficulty is always visible.
  const partiesToShow = useMemo(() => {
    if (selectedParty && !visibleParties.some((party) => party.id === selectedParty.id)) {
      return [selectedParty, ...visibleParties];
    }
    return visibleParties;
  }, [visibleParties, selectedParty]);

  // Bring the selected party into view (e.g. on edit it may sit below the scroll fold).
  const selectedPartyRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    selectedPartyRef.current?.scrollIntoView({ block: 'nearest' });
  }, [selectedParty?.id]);

  return (
    <section className="lg:pr-5 lg:border-r-2 lg:border-dotted lg:border-brand">
      <div className="flex justify-between items-baseline mb-3">
        <h2 className="font-bold text-ink">
          Party <span aria-hidden="true" className="text-red-600">*</span>
        </h2>
        <span className="text-muted text-xs">Tap a card to select</span>
      </div>
      <input
        type="text"
        placeholder="Search parties..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="bg-white mb-3 px-4 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand w-full"
      />
      {isLoading && <p className="text-muted">Loading parties…</p>}
      {!isLoading && partiesToShow.length === 0 && (
        <p className="text-muted">No parties — create one on the Parties page first.</p>
      )}
      <div className="space-y-2 pr-1 max-h-[18rem] overflow-y-auto">
        {partiesToShow.map((party) => (
          <button
            key={party.id}
            ref={party.id === selectedParty?.id ? selectedPartyRef : null}
            type="button"
            onClick={() => onChoose(party)}
            className="block w-full text-left"
          >
            <PartyCard party={party} selectable selected={party.id === selectedParty?.id} />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 my-3 text-muted text-xs">
        <span className="flex-1 border-t border-line" />
        or
        <span className="flex-1 border-t border-line" />
      </div>

      <button
        type="button"
        onClick={onCreateClick}
        className="flex items-center gap-3 bg-brand-soft px-4 py-3 border border-brand-border border-dashed rounded-xl w-full text-left"
      >
        <span className="flex flex-shrink-0 justify-center items-center bg-white rounded-lg w-9 h-9 font-bold text-brand">
          ＋
        </span>
        <span>
          <span className="block font-semibold text-brand-ink">Create a new party</span>
          <span className="block text-muted text-xs">Saved and selected automatically.</span>
        </span>
      </button>
    </section>
  );
};
