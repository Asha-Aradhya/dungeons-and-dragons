import { Party, PartyInput } from './types/Parties';

const API_BASE = import.meta.env.VITE_API_BASE;

type CreatedResponse = { id: number; message?: string };

export const getParties = async (): Promise<Party[]> => {
  const res = await fetch(`${API_BASE}/parties`);
  if (!res.ok) throw new Error(`Failed to fetch parties (${res.status})`);
  return res.json();
};

export const createParty = async (input: PartyInput): Promise<CreatedResponse> => {
  const res = await fetch(`${API_BASE}/parties`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Failed to create party (${res.status})`);
  return res.json();
};

export const updateParty = async (id: number, input: PartyInput): Promise<CreatedResponse> => {
  const res = await fetch(`${API_BASE}/parties/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Failed to update party (${res.status})`);
  return res.json();
};

export const deleteParty = async (id: number): Promise<void> => {
  // 204 No Content — nothing to parse.
  const res = await fetch(`${API_BASE}/parties/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Failed to delete party (${res.status})`);
};
