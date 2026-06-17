import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createEncounter, deleteEncounter, getEncounters, updateEncounter } from '@api/encountersAPI';
import { EncounterInput } from '@api/types/Encounters';

export const useEncounters = () => {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['encounters'] });

  const encountersQuery = useQuery({ queryKey: ['encounters'], queryFn: getEncounters });

  const createEncounterData = useMutation({ mutationFn: createEncounter, onSuccess: invalidate });

  const updateEncounterData = useMutation({
    mutationFn: ({ id, input }: { id: number; input: EncounterInput }) => updateEncounter(id, input),
    onSuccess: invalidate,
  });

  const deleteEncounterData = useMutation({ mutationFn: deleteEncounter, onSuccess: invalidate });

  return { encountersQuery, createEncounterData, updateEncounterData, deleteEncounterData };
};
