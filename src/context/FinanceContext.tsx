import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Budget, Transaction } from '../types/finance';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage';

interface FinanceContextValue {
  transactions: Transaction[];
  budget: Budget;
  isHydrated: boolean;
  addTransaction: (tx: Transaction) => void;
  updateTransaction: (tx: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setMonthlyBudget: (amount: number) => void;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

const DEFAULT_BUDGET: Budget = { monthlyBudget: 0 };

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budget, setBudget] = useState<Budget>(DEFAULT_BUDGET);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setTransactions(loadFromStorage<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []));
    setBudget(loadFromStorage<Budget>(STORAGE_KEYS.BUDGET, DEFAULT_BUDGET));
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
  }, [transactions, isHydrated]);

  useEffect(() => {
    if (isHydrated) saveToStorage(STORAGE_KEYS.BUDGET, budget);
  }, [budget, isHydrated]);

  const addTransaction = useCallback((tx: Transaction) => {
    setTransactions((prev) => [tx, ...prev]);
  }, []);

  const updateTransaction = useCallback((updated: Transaction) => {
    setTransactions((prev) => prev.map((tx) => (tx.id === updated.id ? updated : tx)));
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }, []);

  const setMonthlyBudget = useCallback((amount: number) => {
    setBudget({ monthlyBudget: amount });
  }, []);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budget,
        isHydrated,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        setMonthlyBudget,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance(): FinanceContextValue {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within a FinanceProvider');
  return ctx;
}
