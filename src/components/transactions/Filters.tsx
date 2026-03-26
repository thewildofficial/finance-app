import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, type TransactionFilters, type SortField, type SortDirection } from '../../types/finance';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

interface FiltersProps {
  filters: TransactionFilters;
  onChange: (filters: Partial<TransactionFilters>) => void;
}

const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

const selectStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: 'var(--radius-sm)',
  border: '1.5px solid var(--border-light)',
  background: 'var(--bg-input)',
  color: 'var(--text-primary)',
  fontSize: '0.8125rem',
  outline: 'none',
  cursor: 'pointer',
};

const inputStyle: React.CSSProperties = {
  ...selectStyle,
  cursor: 'text',
};

export function Filters({ filters, onChange }: FiltersProps) {
  const toggleSort = (field: SortField) => {
    if (filters.sortField === field) {
      const next: SortDirection = filters.sortDirection === 'asc' ? 'desc' : 'asc';
      onChange({ sortDirection: next });
    } else {
      onChange({ sortField: field, sortDirection: 'desc' });
    }
  };

  const SortIcon = filters.sortDirection === 'asc' ? FiArrowUp : FiArrowDown;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--space-sm)',
        alignItems: 'center',
      }}
    >
      <select
        value={filters.category}
        onChange={(e) => onChange({ category: e.target.value })}
        style={selectStyle}
      >
        <option value="">All Categories</option>
        {ALL_CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={filters.type}
        onChange={(e) => onChange({ type: e.target.value as TransactionFilters['type'] })}
        style={selectStyle}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="date"
        value={filters.dateFrom}
        onChange={(e) => onChange({ dateFrom: e.target.value })}
        style={inputStyle}
        title="From date"
      />
      <input
        type="date"
        value={filters.dateTo}
        onChange={(e) => onChange({ dateTo: e.target.value })}
        style={inputStyle}
        title="To date"
      />

      <div
        style={{
          display: 'flex',
          gap: '2px',
          marginLeft: 'auto',
          background: 'var(--rose-100)',
          borderRadius: 'var(--radius-sm)',
          padding: '2px',
        }}
      >
        {(['date', 'amount', 'category'] as SortField[]).map((field) => (
          <button
            key={field}
            onClick={() => toggleSort(field)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 10px',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.75rem',
              fontWeight: filters.sortField === field ? 600 : 400,
              background: filters.sortField === field ? 'var(--bg-card)' : 'transparent',
              color: filters.sortField === field ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer',
              textTransform: 'capitalize',
              boxShadow: filters.sortField === field ? 'var(--shadow-sm)' : 'none',
              transition: 'all var(--transition-fast)',
            }}
          >
            {field}
            {filters.sortField === field && <SortIcon size={12} />}
          </button>
        ))}
      </div>
    </div>
  );
}
