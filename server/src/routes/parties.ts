import { Router } from 'express';
import { db } from '../db';
import { MemberRow, PartyRow } from '../types';
import { toMember } from '../serializers';

// Mounted at /parties in index.ts, so the paths below are relative to that.
export const partiesRouter = Router();

const selectMembers = db.prepare('SELECT id, name, level, character_class FROM party_members WHERE party_id = ?');

const buildParty = (party: PartyRow) => ({
  id: party.id,
  name: party.name,
  members: (selectMembers.all(party.id) as MemberRow[]).map(toMember),
});

const insertPartyMembers = (partyId: number, members: unknown) => {
  if (!Array.isArray(members)) return;
  const stmt = db.prepare(
    'INSERT INTO party_members (party_id, name, level, character_class) VALUES (?, ?, ?, ?)',
  );
  for (const member of members) {
    stmt.run(partyId, member.name, member.level, member.characterClass ?? null);
  }
};

partiesRouter.get('/', (_req, res) => {
  // Newest first so a just-created party shows at the top.
  const parties = db.prepare('SELECT id, name FROM parties ORDER BY id DESC').all() as PartyRow[];
  res.json(parties.map(buildParty));
});

partiesRouter.get('/:id', (req, res) => {
  const party = db.prepare('SELECT id, name FROM parties WHERE id = ?').get(req.params.id) as
    | PartyRow
    | undefined;
  if (!party) return res.status(404).json({ error: 'Party not found' });
  res.json(buildParty(party));
});

partiesRouter.post('/', (req, res) => {
  const { name, members } = req.body;
  if (!name) return res.status(400).json({ error: 'Party name is required' });

  const create = db.transaction(() => {
    const id = db.prepare('INSERT INTO parties (name) VALUES (?)').run(name).lastInsertRowid as number;
    insertPartyMembers(id, members);
    return id;
  });

  res.status(201).json({ id: create(), message: 'Party created' });
});

partiesRouter.put('/:id', (req, res) => {
  const { name, members } = req.body;
  if (!name) return res.status(400).json({ error: 'Party name is required' });

  const update = db.transaction(() => {
    const result = db.prepare('UPDATE parties SET name = ? WHERE id = ?').run(name, req.params.id);
    if (result.changes === 0) return false;
    db.prepare('DELETE FROM party_members WHERE party_id = ?').run(req.params.id);
    insertPartyMembers(Number(req.params.id), members);
    return true;
  });

  if (!update()) return res.status(404).json({ error: 'Party not found' });
  res.json({ id: Number(req.params.id), message: 'Party updated' });
});

partiesRouter.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM parties WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Party not found' });
  res.status(204).end();
});
