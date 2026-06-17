import { ReactNode } from 'react';
import { Monster } from '@api/types/Monsters';
import { MonsterCard } from './MonsterCard';

type MonsterListProps = {
  monsters: Monster[];
  renderAction?: (monster: Monster) => ReactNode;
};

export const MonsterList = ({ monsters, renderAction }: MonsterListProps) => {
  return (
    <div className="gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {monsters.map((monster) => (
        <MonsterCard key={monster.slug} monster={monster} renderAction={renderAction} />
      ))}
    </div>
  );
};
