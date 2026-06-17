export type Monster = {
  slug: string;
  name: string;
  challenge_rating: string;
  type: string;
  img_main: string | null;
};

export type MonsterResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Monster[];
};

export type MonsterAbility = {
  name: string;
  desc: string;
};

export type MonsterDetail = Monster & {
  size: string;
  subtype: string;
  alignment: string;
  desc: string;
  armor_class: number;
  hit_points: number;
  actions: MonsterAbility[] | null;
  special_abilities: MonsterAbility[] | null;
};
