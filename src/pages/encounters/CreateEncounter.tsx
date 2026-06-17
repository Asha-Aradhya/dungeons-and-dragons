import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEncounterForm } from '@hooks/useEncounterForm';
import { useEncounters } from '@hooks/useEncounters';
import { useParties } from '@hooks/useParties';
import { useEncounterCalculator } from '@hooks/useEncounterCalculator';
import { Encounter, EncounterInput } from '@api/types/Encounters';
import { Party, PartyInput } from '@api/types/Parties';
import { SelectedMonster } from '@reducers/encounterForm.reducer';
import { PartyForm } from '@components/parties/PartyForm';
import { Modal } from '@components/ui/Modal';
import { MonsterPickerModal } from '@components/encounters/MonsterPickerModal';
import { PartyPicker } from '@components/encounters/PartyPicker';
import { SelectedMonsters } from '@components/encounters/SelectedMonsters';
import { EncounterDifficulty } from '@components/encounters/EncounterDifficulty';

// The snapshot has no slug, so we key monsters by name when reloading for edit.
const monstersFromEncounter = (encounter: Encounter): SelectedMonster[] =>
  encounter.monsters.map((monster) => ({
    slug: monster.name,
    name: monster.name,
    challengeRating: monster.challengeRating ?? '',
    xp: monster.xp,
    quantity: monster.quantity,
  }));

// Fallback party from the snapshot (id 0) when the source party no longer exists.
const snapshotParty = (encounter: Encounter): Party => ({
  id: 0,
  name: encounter.partyName,
  members: encounter.members.map((member, index) => ({ id: index, ...member })),
});

export const CreateEncounter = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const encounterForm = useEncounterForm();
  const { state } = encounterForm;
  const { encountersQuery, createEncounterData, updateEncounterData } = useEncounters();
  const { partiesQuery, createPartyData } = useParties();
  const navigate = useNavigate();

  const [monsterModalOpen, setMonsterModalOpen] = useState(false);
  const [createPartyOpen, setCreatePartyOpen] = useState(false);

  const editEncounter = isEdit ? encountersQuery.data?.find((encounter) => encounter.id === Number(id)) : undefined;

  // Prefill the form (party + monsters + name) from the saved encounter's frozen snapshot —
  // not the live party — so editing shows exactly what was saved and the difficulty can't
  // drift if that party was changed later. Runs once.
  const hasLoadedSavedEncounter = useRef(false);
  useEffect(() => {
    if (hasLoadedSavedEncounter.current || !editEncounter) return;
    hasLoadedSavedEncounter.current = true;
    encounterForm.load({
      name: editEncounter.name,
      party: snapshotParty(editEncounter),
      monsters: monstersFromEncounter(editEncounter),
    });
  }, [editEncounter, encounterForm]);

  // Stable references so the calculator's memo doesn't recompute on every render.
  const characters = useMemo(() => state.party?.members.map((member) => ({ level: member.level })) ?? [], [state.party]);
  const expandedMonsters = useMemo(
    () => state.monsters.flatMap((monster) => Array.from({ length: monster.quantity }, () => ({ xp: monster.xp }))),
    [state.monsters],
  );

  const calc = useEncounterCalculator(characters, expandedMonsters);
  const totalMonsterCount = state.monsters.reduce((total, monster) => total + monster.quantity, 0);
  const canSave = state.name.trim() !== '' && state.party !== null && state.monsters.length > 0;
  const isSaving = createEncounterData.isPending || updateEncounterData.isPending;

  const finish = () => {
    encounterForm.reset();
    navigate('/encounters');
  };

  const handleSave = () => {
    if (!canSave || !state.party || calc.difficulty === 'None') return;
    const input: EncounterInput = {
      name: state.name.trim(),
      partyName: state.party.name,
      difficulty: calc.difficulty,
      adjustedXp: calc.adjustedXP,
      members: state.party.members.map((member) => ({
        name: member.name,
        level: member.level,
        characterClass: member.characterClass,
      })),
      monsters: state.monsters.map((monster) => ({
        name: monster.name,
        xp: monster.xp,
        quantity: monster.quantity,
        challengeRating: monster.challengeRating,
      })),
    };
    if (isEdit && id) {
      updateEncounterData.mutate({ id: Number(id), input }, { onSuccess: finish });
    } else {
      createEncounterData.mutate(input, { onSuccess: finish });
    }
  };

  const handleCreateParty = (input: PartyInput) => {
    createPartyData.mutate(input, {
      onSuccess: (result) => {
        // Auto-select the new party (constructed from the input + returned id).
        encounterForm.chooseParty({
          id: result.id,
          name: input.name,
          members: input.members.map((member, index) => ({ id: index, ...member })),
        });
        setCreatePartyOpen(false);
      },
    });
  };

  const backLink = (
    <Link to="/encounters" className="inline-flex items-center mb-4 text-muted hover:text-ink">
      ← Back to encounters
    </Link>
  );

  if (isEdit && !hasLoadedSavedEncounter.current) {
    const notFound = !encountersQuery.isLoading && !editEncounter;
    return (
      <div className="mx-auto px-4 py-8 container">
        {backLink}
        <p className={notFound ? 'text-red-600' : 'text-muted'}>
          {notFound ? 'Encounter not found.' : 'Loading encounter…'}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto px-4 py-8 container">
      {backLink}
      <h1 className="mb-6 font-extrabold text-ink text-3xl">{isEdit ? 'Edit encounter' : 'Create encounter'}</h1>

      <div className="mb-5 max-w-md">
        <label htmlFor="encounter-name" className="block mb-1 font-semibold text-ink text-sm">
          Encounter name <span aria-hidden="true" className="text-red-600">*</span>
        </label>
        <input
          id="encounter-name"
          value={state.name}
          onChange={(event) => encounterForm.setName(event.target.value)}
          aria-required="true"
          placeholder="e.g. Goblin Ambush"
          className="bg-white px-3 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand w-full"
        />
      </div>

      <p className="mb-4 font-bold text-muted text-sm text-center">Pick a party and add monsters to see the difficulty.</p>

      <div className="gap-5 grid grid-cols-1 lg:grid-cols-2">
        <PartyPicker
          parties={partiesQuery.data ?? []}
          isLoading={partiesQuery.isLoading}
          selectedParty={state.party}
          onChoose={encounterForm.chooseParty}
          onCreateClick={() => setCreatePartyOpen(true)}
        />
        <SelectedMonsters
          monsters={state.monsters}
          onAddClick={() => setMonsterModalOpen(true)}
          onQuantityChange={encounterForm.setQuantity}
          onRemove={encounterForm.removeMonster}
        />
      </div>

      <EncounterDifficulty
        calc={calc}
        monsterCount={totalMonsterCount}
        canSave={canSave}
        isSaving={isSaving}
        onSave={handleSave}
      />

      <MonsterPickerModal
        open={monsterModalOpen}
        onClose={() => setMonsterModalOpen(false)}
        selectedMonsters={state.monsters}
        onAdd={encounterForm.addMonster}
      />

      <Modal open={createPartyOpen} onClose={() => setCreatePartyOpen(false)} title="New party">
        <PartyForm
          onSubmit={handleCreateParty}
          onCancel={() => setCreatePartyOpen(false)}
          submitting={createPartyData.isPending}
        />
      </Modal>
    </div>
  );
};
