import { ReactNode } from 'react';
import { Monster } from '@api/types/Monsters';
import { crToXp } from '@lib/crToXp';
import { getMonsterGlyph } from '@lib/monsterGlyph';
import { MonsterTypeIcon } from './MonsterTypeIcon';

type MonsterCardProps = {
  monster: Monster;
  renderAction?: (monster: Monster) => ReactNode;
};

export const MonsterCard = ({ monster, renderAction }: MonsterCardProps) => {
  const { name, challenge_rating, type, img_main } = monster;
  const xp = crToXp(challenge_rating);
  const { glyph, color } = getMonsterGlyph(type);

  return (
    <div className="bg-white shadow-sm hover:shadow-md border border-slate-300 rounded-xl overflow-hidden transition-shadow">
      <div className="flex justify-center items-center bg-brand-soft h-32">
        {img_main ? (
          <img src={img_main} alt={name} loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <div role="img" aria-label={type}>
            <MonsterTypeIcon glyph={glyph} className={`w-14 h-14 ${color}`} />
          </div>
        )}
      </div>
      <div className="p-4">
        <h2 className="mb-1 font-bold text-ink text-lg">{name}</h2>
        <p className="mb-3 text-muted text-sm">
          CR {challenge_rating} · {xp} XP
        </p>
        {renderAction?.(monster)}
      </div>
    </div>
  );
};
