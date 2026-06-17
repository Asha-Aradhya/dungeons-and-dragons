// Shapes of the raw rows SQLite returns. Columns are snake_case here;
// the serializers convert them to the camelCase API contract.
export type MemberRow = { id: number; name: string; level: number; character_class: string | null };

export type PartyRow = { id: number; name: string };

export type EncounterRow = {
  id: number;
  name: string;
  party_name: string;
  difficulty: string;
  adjusted_xp: number;
};

export type EncounterMonsterRow = {
  name: string;
  xp: number;
  quantity: number;
  challenge_rating: string | null;
};
