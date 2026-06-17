import { MonsterDetail, MonsterResponse } from './types/Monsters';

const OPEN5E_MONSTERS_URL = 'https://api.open5e.com/v1/monsters/';

export const getMonsters = async ({
  page = 1,
  search = '',
}: {
  page?: number;
  search?: string;
} = {}): Promise<MonsterResponse> => {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set('search', search);

  const response = await fetch(`${OPEN5E_MONSTERS_URL}?${params}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch monsters (${response.status})`);
  }
  return response.json();
};

export const getMonster = async (slug: string): Promise<MonsterDetail> => {
  const response = await fetch(`${OPEN5E_MONSTERS_URL}${slug}/`);
  if (!response.ok) {
    throw new Error(`Failed to fetch monster (${response.status})`);
  }
  return response.json();
};
