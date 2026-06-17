import { useState } from 'react';
import { Modal } from '@components/ui/Modal';
import { MonsterList } from '@components/monsters/MonsterList';
import { useMonsters } from '@hooks/useMonsters';
import { useDebounce } from '@hooks/useDebounce';
import { crToXp } from '@lib/crToXp';
import { SelectedMonster } from '@reducers/encounterForm.reducer';

type MonsterPickerModalProps = {
  open: boolean;
  onClose: () => void;
  selectedMonsters: SelectedMonster[];
  onAdd: (monster: Omit<SelectedMonster, 'quantity'>) => void;
};

export const MonsterPickerModal = ({ open, onClose, selectedMonsters, onAdd }: MonsterPickerModalProps) => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const { data, isLoading, isError, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useMonsters(debouncedSearch);

  const monsters = data?.pages.flatMap((page) => page.results) ?? [];
  const quantityFor = (slug: string) => selectedMonsters.find((monster) => monster.slug === slug)?.quantity ?? 0;

  return (
    <Modal open={open} onClose={onClose} title="Add monsters" modalWidth="max-w-3xl">
      <input
        type="text"
        placeholder="Search monsters..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="bg-white mb-4 px-4 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand w-full"
      />

      {isLoading && <p className="text-muted">Loading monsters…</p>}
      {isError && <p className="text-red-600">Failed to load monsters.</p>}

      <MonsterList
        monsters={monsters}
        renderAction={(monster) => {
          const count = quantityFor(monster.slug);
          return (
            <button
              onClick={() =>
                onAdd({
                  slug: monster.slug,
                  name: monster.name,
                  challengeRating: monster.challenge_rating,
                  xp: crToXp(monster.challenge_rating),
                })
              }
              className="block bg-brand hover:bg-brand-ink px-4 py-2 rounded-lg w-full font-medium text-white text-sm text-center"
            >
              ＋ Add{count > 0 ? ` · ${count}` : ''}
            </button>
          );
        }}
      />

      {hasNextPage && (
        <div className="mt-4 text-center">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="bg-white hover:bg-brand-soft disabled:opacity-50 px-5 py-2 border border-brand-border rounded-lg font-medium text-brand-ink text-sm"
          >
            {isFetchingNextPage ? 'Loading…' : '↓ Load more'}
          </button>
        </div>
      )}
    </Modal>
  );
};
