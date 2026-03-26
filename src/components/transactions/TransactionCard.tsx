import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiRepeat } from 'react-icons/fi';
import type { Transaction } from '../../types/finance';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../utils/currencyFormatter';
import { format, parseISO } from 'date-fns';

interface TransactionCardProps {
  transaction: Transaction;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionCard({ transaction, onEdit, onDelete }: TransactionCardProps) {
  const isIncome = transaction.type === 'income';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--space-md)',
        padding: 'var(--space-md) var(--space-lg)',
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-md)',
        border: `1px solid ${transaction.recurring ? 'var(--gold-300)' : 'var(--border-light)'}`,
        boxShadow: 'var(--shadow-sm)',
        transition: 'box-shadow var(--transition-fast)',
      }}
      whileHover={{ boxShadow: '0 4px 16px rgba(28,20,22,0.08)' }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{transaction.title}</span>
          <Badge variant={isIncome ? 'income' : 'expense'}>
            {transaction.type}
          </Badge>
          <Badge>{transaction.category}</Badge>
          {transaction.recurring && (
            <Badge variant="recurring">
              <FiRepeat style={{ marginRight: 4 }} size={10} />
              Recurring
            </Badge>
          )}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-md)',
            marginTop: '4px',
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>{format(parseISO(transaction.date), 'dd MMM yyyy')}</span>
          {transaction.notes && (
            <span
              style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: '200px',
              }}
            >
              {transaction.notes}
            </span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
        <span
          style={{
            fontWeight: 700,
            fontSize: '1rem',
            fontVariantNumeric: 'tabular-nums',
            color: isIncome ? 'var(--income-color)' : 'var(--expense-color)',
            whiteSpace: 'nowrap',
          }}
        >
          {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
        </span>

        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={() => onEdit(transaction)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-muted)',
              display: 'flex',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--accent-light)';
              e.currentTarget.style.color = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = 'var(--text-muted)';
            }}
            title="Edit"
          >
            <FiEdit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(transaction.id)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-muted)',
              display: 'flex',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--expense-bg)';
              e.currentTarget.style.color = 'var(--expense-color)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = 'var(--text-muted)';
            }}
            title="Delete"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
