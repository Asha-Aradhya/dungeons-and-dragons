export type PartyMember = {
  id: number;
  name: string;
  level: number;
  characterClass?: string;
};

export type Party = {
  id: number;
  name: string;
  members: PartyMember[];
};

// Shape sent to the API on create/update,no server-assigned ids yet.
export type PartyMemberInput = {
  name: string;
  level: number;
  characterClass?: string;
};

export type PartyInput = {
  name: string;
  members: PartyMemberInput[];
};