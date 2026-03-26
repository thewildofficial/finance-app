import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiList } from 'react-icons/fi';
import type { Transaction, TransactionFilters } from '../types/finance';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { TransactionCard } from '../components/transactions/TransactionCard';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { SearchBar } from '../components/transactions/SearchBar';
import { Filters } from '../components/transactions/Filters';

const DEFAULT_FILTERS: TransactionFilters = {
  search: '',
  category: '',
  type: 'all',
  dateFrom: '',
  dateTo: '',
  sortField: 'date',
  sortDirection: 'desc',
};

export function TransactionsPage() {
  const [rawSearch, setRawSearch] = useState('');
  const debouncedSearch = useDebounce(rawSearch);
  const [filters, setFilters] = useState<TransactionFilters>(DEFAULT_FILTERS);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const activeFilters: TransactionFilters = { ...filters, search: debouncedSearch };
  const { transactions, updateTransaction, deleteTransaction } = useTransactions(activeFilters);
  const navigate = useNavigate();

  const handleFilterChange = useCallback((patch: Partial<TransactionFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      if (window.confirm('Delete this transaction?')) {
        deleteTransaction(id);
        toast.success('Transaction deleted');
      }
    },
    [deleteTransaction],
  );

  const handleEdit = useCallback((tx: Transaction) => {
    setEditingTx(tx);
  }, []);

  const handleEditSubmit = useCallback(
    (tx: Transaction) => {
      updateTransaction(tx);
      setEditingTx(null);
      toast.success('Transaction updated');
    },
    [updateTransaction],
  );

  return (
    <div>
      <PageHeader
        title="Transactions"
        subtitle={`${transactions.length} transaction${transactions.length !== 1 ? 's' : ''}`}
        action={<Button onClick={() => navigate('/transactions/new')}>+ Add New</Button>}
      />

      {editingTx && (
        <div style={{ marginBottom: 'var(--space-lg)' }}>
          <h3 style={{ marginBottom: 'var(--space-sm)' }}>Editing: {editingTx.title}</h3>
          <TransactionForm
            initial={editingTx}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingTx(null)}
          />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
        <SearchBar value={rawSearch} onChange={setRawSearch} />
        <Filters filters={filters} onChange={handleFilterChange} />
      </div>

      {transactions.length === 0 ? (
        <EmptyState
          icon={<FiList />}
          title="No transactions found"
          description="Try adjusting your filters or add a new transaction."
          actionLabel="Add Transaction"
          onAction={() => navigate('/transactions/new')}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          <AnimatePresence mode="popLayout">
            {transactions.map((tx) => (
              <TransactionCard
                key={tx.id}
                transaction={tx}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
