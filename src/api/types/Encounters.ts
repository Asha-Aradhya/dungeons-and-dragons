import { PartyMemberInput } from './Parties';

export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Deadly' | 'Overwhelming';

export type EncounterMonster = {
  name: string;
  xp: number;
  quantity: number;
  challengeRating?: string;
};

export type Encounter = {
  id: number;
  name: string;
  partyName: string;
  difficulty: Difficulty;
  adjustedXp: number;
  members: PartyMemberInput[];
  monsters: EncounterMonster[];
};

export type EncounterInput = {
  name: string;
  partyName?: string;
  difficulty?: Difficulty;
  adjustedXp?: number;
  members: PartyMemberInput[];
  monsters: EncounterMonster[];
};
