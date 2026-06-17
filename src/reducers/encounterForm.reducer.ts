import { Party } from '@api/types/Parties';

export type SelectedMonster = {
  slug: string;
  name: string;
  challengeRating: string;
  xp: number;
  quantity: number;
};

export type EncounterFormState = {
  party: Party | null;
  monsters: SelectedMonster[];
  name: string;
};

export type EncounterFormAction =
  | { type: 'CHOOSE_PARTY'; party: Party }
  | { type: 'ADD_MONSTER'; monster: Omit<SelectedMonster, 'quantity'> }
  | { type: 'REMOVE_MONSTER'; slug: string }
  | { type: 'SET_QUANTITY'; slug: string; quantity: number }
  | { type: 'SET_NAME'; name: string }
  | { type: 'LOAD'; state: EncounterFormState }
  | { type: 'RESET' };

export const initialEncounterFormState: EncounterFormState = { party: null, monsters: [], name: '' };

export const encounterFormReducer = (state: EncounterFormState, action: EncounterFormAction): EncounterFormState => {
  switch (action.type) {
    case 'CHOOSE_PARTY':
      return { ...state, party: action.party };
    case 'ADD_MONSTER': {
      const alreadySelected = state.monsters.some((monster) => monster.slug === action.monster.slug);
      if (alreadySelected) {
        return {
          ...state,
          monsters: state.monsters.map((monster) =>
            monster.slug === action.monster.slug ? { ...monster, quantity: monster.quantity + 1 } : monster,
          ),
        };
      }
      return { ...state, monsters: [...state.monsters, { ...action.monster, quantity: 1 }] };
    }
    case 'REMOVE_MONSTER':
      return { ...state, monsters: state.monsters.filter((monster) => monster.slug !== action.slug) };
    case 'SET_QUANTITY':
      return {
        ...state,
        monsters: state.monsters.map((monster) =>
          monster.slug === action.slug ? { ...monster, quantity: Math.max(1, action.quantity) } : monster,
        ),
      };
    case 'SET_NAME':
      return { ...state, name: action.name };
    case 'LOAD':
      return action.state;
    case 'RESET':
      return initialEncounterFormState;
  }
};
