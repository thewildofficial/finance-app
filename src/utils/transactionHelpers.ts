import { compareAsc, isWithinInterval, parseISO } from 'date-fns';
import type { Transaction, TransactionFilters } from '../types/finance';

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters,
): Transaction[] {
  return transactions.filter((tx) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchesTitle = tx.title.toLowerCase().includes(q);
      const matchesNotes = tx.notes.toLowerCase().includes(q);
      if (!matchesTitle && !matchesNotes) return false;
    }

    if (filters.category && tx.category !== filters.category) return false;

    if (filters.type !== 'all' && tx.type !== filters.type) return false;

    if (filters.dateFrom || filters.dateTo) {
      const txDate = parseISO(tx.date);
      const from = filters.dateFrom ? parseISO(filters.dateFrom) : new Date(0);
      const to = filters.dateTo ? parseISO(filters.dateTo) : new Date(9999, 11, 31);
      if (!isWithinInterval(txDate, { start: from, end: to })) return false;
    }

    return true;
  });
}

export function sortTransactions(
  transactions: Transaction[],
  field: TransactionFilters['sortField'],
  direction: TransactionFilters['sortDirection'],
): Transaction[] {
  const sorted = [...transactions];
  sorted.sort((a, b) => {
    switch (field) {
      case 'date': {
        const cmp = compareAsc(parseISO(a.date), parseISO(b.date));
        return direction === 'asc' ? cmp : -cmp;
      }
      case 'amount': {
        const cmp = a.amount - b.amount;
        return direction === 'asc' ? cmp : -cmp;
      }
      case 'category': {
        const cmp = a.category.localeCompare(b.category);
        return direction === 'asc' ? cmp : -cmp;
      }
    }
  });
  return sorted;
}

export function getProcessedTransactions(
  transactions: Transaction[],
  filters: TransactionFilters,
): Transaction[] {
  const filtered = filterTransactions(transactions, filters);
  return sortTransactions(filtered, filters.sortField, filters.sortDirection);
}
