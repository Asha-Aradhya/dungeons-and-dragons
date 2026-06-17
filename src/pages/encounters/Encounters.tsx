import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useEncounters } from '@hooks/useEncounters';
import { Encounter } from '@api/types/Encounters';
import { EncounterCard } from '@components/encounters/EncounterCard';
import { ConfirmDialog } from '@components/ui/ConfirmDialog';

export const Encounters = () => {
  const { encountersQuery, deleteEncounterData } = useEncounters();
  const [search, setSearch] = useState('');
  const [encounterToDelete, setEncounterToDelete] = useState<Encounter | null>(null);

  const visibleEncounters = useMemo(() => {
    const encounters = encountersQuery.data ?? [];
    return encounters.filter((encounter) => encounter.name.toLowerCase().includes(search.toLowerCase()));
  }, [encountersQuery.data, search]);

  const confirmDelete = () => {
    if (encounterToDelete) {
      deleteEncounterData.mutate(encounterToDelete.id, { onSuccess: () => setEncounterToDelete(null) });
    }
  };

  return (
    <div className="mx-auto px-4 py-8 container">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-extrabold text-ink text-3xl">Encounters</h1>
        <Link
          to="/encounters/create"
          className="bg-brand hover:bg-brand-ink px-5 py-2 rounded-lg font-medium text-white"
        >
          ＋ Create encounter
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search encounters..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="bg-white mb-6 px-4 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand w-full max-w-md"
      />

      {encountersQuery.isLoading && <p className="text-muted">Loading encounters…</p>}
      {encountersQuery.isError && <p className="text-red-600">Failed to load encounters.</p>}

      {!encountersQuery.isLoading && !encountersQuery.isError && visibleEncounters.length === 0 && (
        <div className="py-12 text-center">
          <p className="mb-4 text-muted">No encounters saved yet.</p>
          <Link
            to="/encounters/create"
            className="inline-block bg-brand hover:bg-brand-ink px-5 py-2 rounded-lg font-medium text-white"
          >
            ＋ Create encounter
          </Link>
        </div>
      )}

      <div className="gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {visibleEncounters.map((encounter) => (
          <EncounterCard
            key={encounter.id}
            encounter={encounter}
            renderAction={() => (
              <>
                <Link
                  to={`/encounters/${encounter.id}/edit`}
                  className="flex-1 px-3 py-2 border border-brand-border rounded-lg font-medium text-brand-ink text-sm text-center"
                >
                  Edit
                </Link>
                <button
                  onClick={() => setEncounterToDelete(encounter)}
                  className="flex-1 px-3 py-2 border border-red-200 rounded-lg font-medium text-red-600 text-sm"
                >
                  Delete
                </button>
              </>
            )}
          />
        ))}
      </div>

      <ConfirmDialog
        open={encounterToDelete !== null}
        title="Delete encounter"
        message={
          <>
            Delete <span className="font-semibold">{encounterToDelete?.name}</span>? This can&apos;t be undone.
          </>
        }
        confirmLabel="Delete"
        pendingLabel="Deleting…"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setEncounterToDelete(null)}
        pending={deleteEncounterData.isPending}
      />
    </div>
  );
};
