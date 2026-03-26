import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import type { Transaction, TransactionFilters } from '../types/finance';
import { getProcessedTransactions } from '../utils/transactionHelpers';

export function useTransactions(filters: TransactionFilters) {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinance();

  const processed = useMemo(
    () => getProcessedTransactions(transactions, filters),
    [transactions, filters],
  );

  const getById = (id: string): Transaction | undefined =>
    transactions.find((tx) => tx.id === id);

  return {
    transactions: processed,
    allTransactions: transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getById,
  };
}
