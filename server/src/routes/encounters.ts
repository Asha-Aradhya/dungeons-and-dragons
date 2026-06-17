import { Router } from 'express';
import { db } from '../db';
import { MemberRow, EncounterRow, EncounterMonsterRow } from '../types';
import { toMember, toEncounterMonster } from '../serializers';

// Mounted at /encounters in index.ts. Encounters are denormalised snapshots:
// the party members + monsters are copied in, so they stay accurate even if the source party changes.
export const encountersRouter = Router();

const selectEncounterMembers = db.prepare(
  'SELECT id, name, level, character_class FROM encounter_party_members WHERE encounter_id = ?',
);
const selectEncounterMonsters = db.prepare(
  'SELECT name, xp, quantity, challenge_rating FROM encounter_monsters WHERE encounter_id = ?',
);

const buildEncounter = (encounter: EncounterRow) => ({
  id: encounter.id,
  name: encounter.name,
  partyName: encounter.party_name,
  difficulty: encounter.difficulty,
  adjustedXp: encounter.adjusted_xp,
  members: (selectEncounterMembers.all(encounter.id) as MemberRow[]).map(toMember),
  monsters: (selectEncounterMonsters.all(encounter.id) as EncounterMonsterRow[]).map(toEncounterMonster),
});

const insertSnapshot = (encounterId: number, members: unknown, monsters: unknown) => {
  if (Array.isArray(members)) {
    const stmt = db.prepare(
      'INSERT INTO encounter_party_members (encounter_id, name, level, character_class) VALUES (?, ?, ?, ?)',
    );
    for (const member of members) stmt.run(encounterId, member.name, member.level, member.characterClass ?? null);
  }
  if (Array.isArray(monsters)) {
    const stmt = db.prepare(
      'INSERT INTO encounter_monsters (encounter_id, name, xp, quantity, challenge_rating) VALUES (?, ?, ?, ?, ?)',
    );
    for (const monster of monsters) {
      stmt.run(encounterId, monster.name, monster.xp, monster.quantity, monster.challengeRating ?? null);
    }
  }
};

encountersRouter.get('/', (_req, res) => {
  const encounters = db
    .prepare('SELECT id, name, party_name, difficulty, adjusted_xp FROM encounters')
    .all() as EncounterRow[];
  res.json(encounters.map(buildEncounter));
});

encountersRouter.get('/:id', (req, res) => {
  const encounter = db
    .prepare('SELECT id, name, party_name, difficulty, adjusted_xp FROM encounters WHERE id = ?')
    .get(req.params.id) as EncounterRow | undefined;
  if (!encounter) return res.status(404).json({ error: 'Encounter not found' });
  res.json(buildEncounter(encounter));
});

encountersRouter.post('/', (req, res) => {
  const { name, partyName, difficulty, adjustedXp, members, monsters } = req.body;
  if (!name) return res.status(400).json({ error: 'Encounter name is required' });

  const create = db.transaction(() => {
    const id = db
      .prepare('INSERT INTO encounters (name, party_name, difficulty, adjusted_xp) VALUES (?, ?, ?, ?)')
      .run(name, partyName ?? '', difficulty ?? '', adjustedXp ?? 0).lastInsertRowid as number;
    insertSnapshot(id, members, monsters);
    return id;
  });

  res.status(201).json({ id: create(), message: 'Encounter created' });
});

encountersRouter.put('/:id', (req, res) => {
  const { name, partyName, difficulty, adjustedXp, members, monsters } = req.body;
  if (!name) return res.status(400).json({ error: 'Encounter name is required' });

  const update = db.transaction(() => {
    const result = db
      .prepare('UPDATE encounters SET name = ?, party_name = ?, difficulty = ?, adjusted_xp = ? WHERE id = ?')
      .run(name, partyName ?? '', difficulty ?? '', adjustedXp ?? 0, req.params.id);
    if (result.changes === 0) return false;
    db.prepare('DELETE FROM encounter_party_members WHERE encounter_id = ?').run(req.params.id);
    db.prepare('DELETE FROM encounter_monsters WHERE encounter_id = ?').run(req.params.id);
    insertSnapshot(Number(req.params.id), members, monsters);
    return true;
  });

  if (!update()) return res.status(404).json({ error: 'Encounter not found' });
  res.json({ id: Number(req.params.id), message: 'Encounter updated' });
});

encountersRouter.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM encounters WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Encounter not found' });
  res.status(204).end();
});
