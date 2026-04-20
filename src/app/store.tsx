import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { seedState } from '@/data/seed';
import { AppState, Entry, Launch, Reimbursement } from '@/domain/types';
import { reimbursementStatus } from '@/domain/rules';

type Mode = 'visitor' | 'authenticated' | 'shared';

type Action =
  | { type: 'ADD_ENTRY'; payload: Entry }
  | { type: 'ADD_LAUNCH'; payload: Launch }
  | { type: 'ADD_REIMBURSEMENT_RECEIPT'; payload: { reimbursementId: string; value: number; date: string; note?: string } }
  | { type: 'UPDATE_FINANCING_BUILDER_SPENT' }
  | { type: 'ADD_ADMIN_ITEM'; payload: { key: keyof AppState['admin']; value: string } }
  | { type: 'REMOVE_ADMIN_ITEM'; payload: { key: keyof AppState['admin']; value: string } };
  | { type: 'UPDATE_FINANCING_BUILDER_SPENT' };

const reducer = (state: AppState, action: Action): AppState => {
  if (action.type === 'ADD_ENTRY') return { ...state, entries: [action.payload, ...state.entries] };

  if (action.type === 'ADD_LAUNCH') {
    const launches = [action.payload, ...state.launches];
    const reimbursements = action.payload.reimburseBuilder
      ? [
          {
            id: crypto.randomUUID(),
            launchId: action.payload.id,
            totalReceivable: action.payload.totalValue,
            totalReceived: 0,
            status: 'pendente' as const,
            receipts: []
          },
          ...state.reimbursements
        ]
      : state.reimbursements;
    return { ...state, launches, reimbursements };
  }

  if (action.type === 'ADD_REIMBURSEMENT_RECEIPT') {
    const reimbursements = state.reimbursements.map((r) => {
      if (r.id !== action.payload.reimbursementId) return r;
      const totalReceived = r.totalReceived + action.payload.value;
      return {
        ...r,
        totalReceived,
        status: reimbursementStatus(r.totalReceivable, totalReceived),
        receipts: [{ id: crypto.randomUUID(), date: action.payload.date, value: action.payload.value, note: action.payload.note }, ...r.receipts]
      };
    });
    return { ...state, reimbursements };
  }

  if (action.type === 'UPDATE_FINANCING_BUILDER_SPENT') {
    const builderSpent = state.launches.filter((l) => l.reimburseBuilder).reduce((acc, l) => acc + l.totalValue, 0);
    return { ...state, financing: { ...state.financing, builderSpent } };
  }

  if (action.type === 'ADD_ADMIN_ITEM') {
    const current = state.admin[action.payload.key] as string[];
    const normalized = action.payload.value.trim();
    if (!normalized || current.includes(normalized)) return state;
    return {
      ...state,
      admin: {
        ...state.admin,
        [action.payload.key]: [...current, normalized]
      }
    };
  }

  if (action.type === 'REMOVE_ADMIN_ITEM') {
    const current = state.admin[action.payload.key] as string[];
    return {
      ...state,
      admin: {
        ...state.admin,
        [action.payload.key]: current.filter((item) => item !== action.payload.value)
      }
    };
  }

  return state;
};

interface StoreValue {
  state: AppState;
  mode: Mode;
  setMode: (mode: Mode) => void;
  dispatch: React.Dispatch<Action>;
}

const StoreContext = createContext<StoreValue | undefined>(undefined);

const STORAGE_KEY = 'gestao-gastos-construcao-v1';

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const persisted = localStorage.getItem(STORAGE_KEY);
  const [state, dispatch] = useReducer(reducer, persisted ? (JSON.parse(persisted) as AppState) : seedState);
  const [mode, setMode] = useReducer((_s: Mode, next: Mode) => next, 'visitor' as Mode);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => ({ state, mode, setMode, dispatch }), [state, mode]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore deve estar dentro do provider');
  return ctx;
};
