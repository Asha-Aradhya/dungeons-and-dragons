import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createParty, deleteParty, getParties, updateParty } from '@api/partiesAPI';
import { PartyInput } from '@api/types/Parties';

export const useParties = () => {
  const queryClient = useQueryClient();
  // After any write, refetch the list so the UI reflects the server.
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['parties'] });

  const partiesQuery = useQuery({ queryKey: ['parties'], queryFn: getParties });

  const createPartyData = useMutation({ mutationFn: createParty, onSuccess: invalidate });

  const updatePartyData = useMutation({
    mutationFn: ({ id, input }: { id: number; input: PartyInput }) => updateParty(id, input),
    onSuccess: invalidate,
  });

  const deletePartyData = useMutation({ mutationFn: deleteParty, onSuccess: invalidate });

  return { partiesQuery, createPartyData, updatePartyData, deletePartyData };
};
