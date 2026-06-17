import { SelectedMonster } from '@reducers/encounterForm.reducer';

type SelectedMonstersProps = {
  monsters: SelectedMonster[];
  onAddClick: () => void;
  onQuantityChange: (slug: string, quantity: number) => void;
  onRemove: (slug: string) => void;
};

export const SelectedMonsters = ({ monsters, onAddClick, onQuantityChange, onRemove }: SelectedMonstersProps) => (
  <section>
    <div className="flex justify-between items-center mb-3">
      <h2 className="font-bold text-ink">
        Monsters <span aria-hidden="true" className="text-red-600">*</span>
      </h2>
      <button
        type="button"
        onClick={onAddClick}
        className="bg-white hover:bg-brand-soft px-3 py-1.5 border border-brand-border rounded-lg font-medium text-brand-ink text-sm"
      >
        ＋ Add monsters
      </button>
    </div>
    {monsters.length === 0 ? (
      <p className="text-muted">No monsters yet — add some to build the encounter.</p>
    ) : (
      <div className="space-y-2">
        {monsters.map((monster) => (
          <div
            key={monster.slug}
            className="flex justify-between items-center bg-white p-3 border border-slate-300 rounded-xl"
          >
            <div>
              <p className="font-semibold text-ink">{monster.name}</p>
              <p className="text-muted text-sm">
                CR {monster.challengeRating} · {monster.xp} XP each
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-2 py-1 border border-line rounded-lg">
                <button
                  type="button"
                  onClick={() => onQuantityChange(monster.slug, monster.quantity - 1)}
                  aria-label="Decrease quantity"
                  className="text-muted hover:text-ink"
                >
                  −
                </button>
                <span className="w-5 font-semibold text-center">{monster.quantity}</span>
                <button
                  type="button"
                  onClick={() => onQuantityChange(monster.slug, monster.quantity + 1)}
                  aria-label="Increase quantity"
                  className="text-muted hover:text-ink"
                >
                  ＋
                </button>
              </div>
              <button
                type="button"
                onClick={() => onRemove(monster.slug)}
                aria-label="Remove monster"
                className="text-muted hover:text-red-600"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
);
