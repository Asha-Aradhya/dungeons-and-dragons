import { useReducer } from 'react';
import { Party } from '@api/types/Parties';
import {
  EncounterFormState,
  encounterFormReducer,
  initialEncounterFormState,
  SelectedMonster,
} from '@reducers/encounterForm.reducer';

export const useEncounterForm = () => {
  const [state, dispatch] = useReducer(encounterFormReducer, initialEncounterFormState);

  return {
    state,
    chooseParty: (party: Party) => dispatch({ type: 'CHOOSE_PARTY', party }),
    addMonster: (monster: Omit<SelectedMonster, 'quantity'>) => dispatch({ type: 'ADD_MONSTER', monster }),
    removeMonster: (slug: string) => dispatch({ type: 'REMOVE_MONSTER', slug }),
    setQuantity: (slug: string, quantity: number) => dispatch({ type: 'SET_QUANTITY', slug, quantity }),
    setName: (name: string) => dispatch({ type: 'SET_NAME', name }),
    load: (loadedState: EncounterFormState) => dispatch({ type: 'LOAD', state: loadedState }),
    reset: () => dispatch({ type: 'RESET' }),
  };
};
