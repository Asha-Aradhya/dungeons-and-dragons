import { GlyphKey } from '@components/monsters/MonsterTypeIcon';

type MonsterGlyph = {
  glyph: GlyphKey;
  color: string;
};

// Keyed off open5e's `type`. The seam where real per-type art would slot in later.
const GLYPH_BY_TYPE: Record<string, MonsterGlyph> = {
  Aberration: { glyph: 'aberration', color: 'text-purple-500' },
  Beast: { glyph: 'beast', color: 'text-lime-600' },
  Celestial: { glyph: 'celestial', color: 'text-amber-500' },
  Construct: { glyph: 'construct', color: 'text-slate-500' },
  Dragon: { glyph: 'dragon', color: 'text-red-500' },
  Elemental: { glyph: 'elemental', color: 'text-orange-500' },
  Fey: { glyph: 'fey', color: 'text-pink-500' },
  Fiend: { glyph: 'fiend', color: 'text-rose-600' },
  Giant: { glyph: 'giant', color: 'text-stone-500' },
  Humanoid: { glyph: 'humanoid', color: 'text-sky-600' },
  Monstrosity: { glyph: 'monstrosity', color: 'text-teal-600' },
  Ooze: { glyph: 'ooze', color: 'text-green-600' },
  Plant: { glyph: 'plant', color: 'text-emerald-600' },
  Undead: { glyph: 'undead', color: 'text-zinc-500' },
  Swarm: { glyph: 'swarm', color: 'text-yellow-600' },
};

const DEFAULT_GLYPH: MonsterGlyph = { glyph: 'blob', color: 'text-brand' };

export const getMonsterGlyph = (type: string): MonsterGlyph => GLYPH_BY_TYPE[type] ?? DEFAULT_GLYPH;
