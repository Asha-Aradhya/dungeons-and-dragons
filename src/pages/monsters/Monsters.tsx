import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMonsters } from '@hooks/useMonsters';
import { useDebounce } from '@hooks/useDebounce';
import { MonsterList } from '@components/monsters/MonsterList';

export const Monsters = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm);

  const { data, isLoading, isError, error, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useMonsters(debouncedSearch);

  const monsters = data?.pages.flatMap((page) => page.results) ?? [];
  const totalCount = data?.pages[0]?.count ?? 0;

  return (
    <div className="mx-auto px-4 py-8 container">
      <h1 className="mb-6 font-extrabold text-ink text-3xl">Monsters</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search monsters..."
          className="bg-white px-4 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand w-full max-w-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {isLoading && <p className="text-muted">Loading monsters…</p>}

      {isError && <p className="text-red-600">Failed to load monsters: {error.message}</p>}

      {!isLoading && !isError && monsters.length === 0 && (
        <p className="text-muted">No monsters found.</p>
      )}

      {!isLoading && !isError && monsters.length > 0 && (
        <>
          <MonsterList
            monsters={monsters}
            renderAction={(monster) => (
              <Link
                to={`/monsters/${monster.slug}`}
                className="block bg-white hover:bg-brand-soft px-4 py-2 border border-brand-border rounded-lg font-medium text-brand-ink text-sm text-center"
              >
                View details
              </Link>
            )}
          />

          <div className="mt-8 text-center">
            {hasNextPage && (
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="inline-flex items-center gap-2 bg-white hover:bg-brand-soft disabled:opacity-50 px-5 py-2 border border-brand-border rounded-lg font-medium text-brand-ink text-sm"
              >
                {isFetchingNextPage ? 'Loading…' : '↓ Load more monsters'}
              </button>
            )}
            <p className="mt-2 text-muted text-sm">
              Showing {monsters.length} of {totalCount}
            </p>
          </div>
        </>
      )}
    </div>
  );
};
