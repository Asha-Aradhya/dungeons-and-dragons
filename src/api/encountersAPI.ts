import { Encounter, EncounterInput } from './types/Encounters';

const API_BASE = import.meta.env.VITE_API_BASE;

type CreatedResponse = { id: number; message?: string };

export const getEncounters = async (): Promise<Encounter[]> => {
  const res = await fetch(`${API_BASE}/encounters`);
  if (!res.ok) throw new Error(`Failed to fetch encounters (${res.status})`);
  return res.json();
};

export const createEncounter = async (input: EncounterInput): Promise<CreatedResponse> => {
  const res = await fetch(`${API_BASE}/encounters`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Failed to create encounter (${res.status})`);
  return res.json();
};

export const updateEncounter = async (id: number, input: EncounterInput): Promise<CreatedResponse> => {
  const res = await fetch(`${API_BASE}/encounters/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Failed to update encounter (${res.status})`);
  return res.json();
};

export const deleteEncounter = async (id: number): Promise<void> => {
  const res = await fetch(`${API_BASE}/encounters/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Failed to delete encounter (${res.status})`);
};
