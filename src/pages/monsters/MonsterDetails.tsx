import { Link, useParams } from 'react-router-dom';
import { useMonster } from '@hooks/useMonster';
import { crToXp } from '@lib/crToXp';
import { getMonsterGlyph } from '@lib/monsterGlyph';
import { MonsterTypeIcon } from '@components/monsters/MonsterTypeIcon';

// open5e text carries light markdown (**bold**, stray _) we don't render — strip the markers.
const stripMarkdown = (text: string) => text.replace(/\*\*/g, '').replace(/_/g, '').trim();

export const MonsterDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: monster, isLoading, isError, error } = useMonster(slug ?? '');

  return (
    <div className="mx-auto px-4 py-8 container">
      <Link to="/monsters" className="inline-flex items-center mb-6 text-muted hover:text-ink">
        ← Back to monsters
      </Link>

      {isLoading && <p className="text-muted">Loading monster…</p>}

      {isError && <p className="text-red-600">Failed to load monster: {error.message}</p>}

      {monster && (
        <div className="bg-white shadow-sm border border-slate-300 rounded-xl overflow-hidden">
          <div className="flex md:flex-row flex-col">
            <div className="flex flex-shrink-0 justify-center items-center bg-slate-100 md:w-56 h-56">
              {monster.img_main ? (
                <img src={monster.img_main} alt={monster.name} className="w-full h-full object-cover" />
              ) : (
                <div role="img" aria-label={monster.type}>
                  <MonsterTypeIcon
                    glyph={getMonsterGlyph(monster.type).glyph}
                    className={`w-24 h-24 ${getMonsterGlyph(monster.type).color}`}
                  />
                </div>
              )}
            </div>

            <div className="flex-1 p-6">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="font-extrabold text-ink text-2xl">{monster.name}</h1>
                <span className="bg-brand-soft px-2.5 py-1 rounded-md font-semibold text-brand-ink text-xs">
                  CR {monster.challenge_rating}
                </span>
                <span className="bg-brand-soft px-2.5 py-1 rounded-md font-semibold text-brand-ink text-xs">
                  {crToXp(monster.challenge_rating)} XP
                </span>
              </div>

              <p className="mb-4 text-muted text-sm capitalize">
                {monster.size} {monster.type}
                {monster.subtype && ` (${monster.subtype})`}
                {monster.alignment && `, ${monster.alignment}`}
              </p>

              <div className="flex gap-3 mb-5">
                <div className="bg-slate-100 px-4 py-2 rounded-lg text-center">
                  <div className="font-bold text-ink text-lg">{monster.armor_class}</div>
                  <div className="text-muted text-xs">Armor Class</div>
                </div>
                <div className="bg-slate-100 px-4 py-2 rounded-lg text-center">
                  <div className="font-bold text-ink text-lg">{monster.hit_points}</div>
                  <div className="text-muted text-xs">Hit Points</div>
                </div>
              </div>

              {monster.desc && (
                <section className="mb-5">
                  <h2 className="mb-1 font-bold text-ink text-sm">About</h2>
                  <p className="text-ink/80 text-sm whitespace-pre-line">{stripMarkdown(monster.desc)}</p>
                </section>
              )}

              {monster.special_abilities && monster.special_abilities.length > 0 && (
                <section className="mb-5">
                  <h2 className="mb-2 font-bold text-ink text-sm">Traits</h2>
                  <ul className="space-y-2">
                    {monster.special_abilities.map((ability) => (
                      <li key={ability.name} className="text-sm">
                        <span className="font-semibold text-ink">{ability.name}.</span>{' '}
                        <span className="text-ink/80">{stripMarkdown(ability.desc)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {monster.actions && monster.actions.length > 0 && (
                <section>
                  <h2 className="mb-2 font-bold text-ink text-sm">Actions</h2>
                  <ul className="space-y-2">
                    {monster.actions.map((action) => (
                      <li key={action.name} className="text-sm">
                        <span className="font-semibold text-ink">{action.name}.</span>{' '}
                        <span className="text-ink/80">{stripMarkdown(action.desc)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
