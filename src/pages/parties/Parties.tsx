import { useMemo, useState } from 'react';
import { useParties } from '@hooks/useParties';
import { Party, PartyInput } from '@api/types/Parties';
import { PartyCard } from '@components/parties/PartyCard';
import { PartyForm } from '@components/parties/PartyForm';
import { Modal } from '@components/ui/Modal';
import { ConfirmDialog } from '@components/ui/ConfirmDialog';

type ModalState = { mode: 'create' } | { mode: 'edit'; party: Party } | null;

export const Parties = () => {
  const { partiesQuery, createPartyData, updatePartyData, deletePartyData } = useParties();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<ModalState>(null);
  const [partyToDelete, setPartyToDelete] = useState<Party | null>(null);

  const visibleParties = useMemo(() => {
    const parties = partiesQuery.data ?? [];
    return parties.filter((party) => party.name.toLowerCase().includes(search.toLowerCase()));
  }, [partiesQuery.data, search]);

  const closeModal = () => setModal(null);

  const handleSubmit = (partyData: PartyInput) => {
    if (modal?.mode === 'edit') {
      updatePartyData.mutate({ id: modal.party.id, input: partyData }, { onSuccess: closeModal });
    } else {
      createPartyData.mutate(partyData, { onSuccess: closeModal });
    }
  };

  const confirmDelete = () => {
    if (partyToDelete) {
      deletePartyData.mutate(partyToDelete.id, { onSuccess: () => setPartyToDelete(null) });
    }
  };

  return (
    <div className="mx-auto px-4 py-8 container">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-extrabold text-ink text-3xl">Parties</h1>
        <button
          onClick={() => setModal({ mode: 'create' })}
          className="bg-brand hover:bg-brand-ink px-5 py-2 rounded-lg font-medium text-white"
        >
          ＋ Create party
        </button>
      </div>

      <input
        type="text"
        placeholder="Search parties..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="bg-white mb-6 px-4 py-2 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-brand w-full max-w-md"
      />

      {partiesQuery.isLoading && <p className="text-muted">Loading parties…</p>}
      {partiesQuery.isError && <p className="text-red-600">Failed to load parties.</p>}

      {!partiesQuery.isLoading && !partiesQuery.isError && visibleParties.length === 0 && (
        <p className="text-muted">You haven't created any parties yet. Create one to begin.</p>
      )}

      <div className="gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {visibleParties.map((party) => (
          <PartyCard
            key={party.id}
            party={party}
            renderAction={() => (
              <>
                <button
                  onClick={() => setModal({ mode: 'edit', party })}
                  className="flex-1 px-3 py-2 border border-brand-border rounded-lg font-medium text-brand-ink text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => setPartyToDelete(party)}
                  className="flex-1 px-3 py-2 border border-red-200 rounded-lg font-medium text-red-600 text-sm"
                >
                  Delete
                </button>
              </>
            )}
          />
        ))}
      </div>

      <Modal
        open={modal !== null}
        onClose={closeModal}
        title={modal?.mode === 'edit' ? 'Edit party' : 'New party'}
      >
        {modal && (
          <PartyForm
            partyToEdit={modal.mode === 'edit' ? modal.party : undefined}
            onSubmit={handleSubmit}
            onCancel={closeModal}
            submitting={createPartyData.isPending || updatePartyData.isPending}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={partyToDelete !== null}
        title="Delete party"
        message={
          <>
            Delete <span className="font-semibold">{partyToDelete?.name}</span>? This can&apos;t be undone.
          </>
        }
        confirmLabel="Delete"
        pendingLabel="Deleting…"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setPartyToDelete(null)}
        pending={deletePartyData.isPending}
      />
    </div>
  );
};
