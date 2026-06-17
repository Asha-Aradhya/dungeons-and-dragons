import { FormEvent, useState } from 'react';
import { Party, PartyInput, PartyMemberInput } from '@api/types/Parties';

// The 12 core 5e classes (difficulty depends on level, not class).
const DND_CLASSES = [
  'Barbarian',
  'Bard',
  'Cleric',
  'Druid',
  'Fighter',
  'Monk',
  'Paladin',
  'Ranger',
  'Rogue',
  'Sorcerer',
  'Warlock',
  'Wizard',
];

// Levels are capped at 1–4 to match the XP threshold table.
const LEVELS = [1, 2, 3, 4];

type PartyFormProps = {
  partyToEdit?: Party;
  onSubmit: (input: PartyInput) => void;
  onCancel: () => void;
  submitting?: boolean;
};

const createNewMember = (): PartyMemberInput => ({ name: '', level: 1, characterClass: DND_CLASSES[0] });

export const PartyForm = ({ partyToEdit, onSubmit, onCancel, submitting }: PartyFormProps) => {
  const [name, setName] = useState(partyToEdit?.name ?? '');
  const [members, setMembers] = useState<PartyMemberInput[]>(
    partyToEdit?.members.map((member) => ({
      name: member.name,
      level: member.level,
      characterClass: member.characterClass,
    })) ?? [createNewMember()],
  );

  const updateMember = (index: number, memberChanges: Partial<PartyMemberInput>) => {
    setMembers(members.map((member, memberIndex) => (memberIndex === index ? { ...member, ...memberChanges } : member)));
  };

  const removeMember = (index: number) => {
    setMembers(members.filter((_, memberIndex) => memberIndex !== index));
  };

  const addMember = () => setMembers([...members, createNewMember()]);

  const canSubmit =
    name.trim() !== '' && members.length > 0 && members.every((member) => member.name.trim() !== '');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit({ name: name.trim(), members });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="party-name" className="block mb-1 font-semibold text-ink text-sm">
          Party name <span aria-hidden="true" className="text-red-600">*</span>
        </label>
        <input
          id="party-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-required="true"
          placeholder="Party name"
          className="bg-white px-3 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand w-full"
        />
      </div>

      <div>
        <p className="mb-2 font-semibold text-ink text-sm">
          Members <span aria-hidden="true" className="text-red-600">*</span>
        </p>
        <div className="space-y-2">
          {members.map((member, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                value={member.name}
                onChange={(event) => updateMember(index, { name: event.target.value })}
                placeholder="Name"
                aria-label="Member name"
                aria-required="true"
                className="flex-1 bg-white px-3 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand min-w-0"
              />
              <select
                value={member.characterClass}
                onChange={(event) => updateMember(index, { characterClass: event.target.value })}
                aria-label="Class"
                className="bg-white px-2 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
              >
                {DND_CLASSES.map((characterClass) => (
                  <option key={characterClass} value={characterClass}>
                    {characterClass}
                  </option>
                ))}
              </select>
              <select
                value={member.level}
                onChange={(event) => updateMember(index, { level: Number(event.target.value) })}
                aria-label="Level"
                className="bg-white px-2 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand"
              >
                {LEVELS.map((level) => (
                  <option key={level} value={level}>
                    Lvl {level}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => removeMember(index)}
                aria-label="Remove member"
                className="px-2 text-muted hover:text-red-600"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addMember}
          className="mt-3 px-3 py-1.5 border border-brand-border rounded-lg font-medium text-brand-ink text-sm"
        >
          ＋ Add member
        </button>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 border border-line rounded-lg text-ink">
          Cancel
        </button>
        <button
          type="submit"
          disabled={!canSubmit || submitting}
          className="bg-brand hover:bg-brand-ink disabled:opacity-50 px-4 py-2 rounded-lg font-medium text-white"
        >
          {submitting ? 'Saving…' : 'Save party'}
        </button>
      </div>
    </form>
  );
};
