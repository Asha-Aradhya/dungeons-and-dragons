import { MemberRow, EncounterMonsterRow } from './types';

// SQLite columns are snake_case; the API contract is camelCase. These map one row to its JSON shape.
// `toMember` is shared by both parties and encounter snapshots (same member shape).
export const toMember = (row: MemberRow) => ({
  id: row.id,
  name: row.name,
  level: row.level,
  characterClass: row.character_class ?? undefined,
});

export const toEncounterMonster = (row: EncounterMonsterRow) => ({
  name: row.name,
  xp: row.xp,
  quantity: row.quantity,
  challengeRating: row.challenge_rating ?? undefined,
});
