import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { startOfMonth, endOfMonth, parseISO, isWithinInterval, format } from 'date-fns';
import { useFinance } from '../context/FinanceContext';
import { PageHeader } from '../components/layout/PageHeader';
import { BudgetCard } from '../components/budget/BudgetCard';
import { Card } from '../components/ui/Card';
import { formatCurrency } from '../utils/currencyFormatter';

export function BudgetPage() {
  const { transactions } = useFinance();

  const monthlyBreakdown = useMemo(() => {
    const now = new Date();
    const start = startOfMonth(now);
    const end = endOfMonth(now);

    const monthExpenses = transactions.filter(
      (tx) =>
        tx.type === 'expense' &&
        isWithinInterval(parseISO(tx.date), { start, end }),
    );

    const byCategory = new Map<string, number>();
    monthExpenses.forEach((tx) => {
      byCategory.set(tx.category, (byCategory.get(tx.category) ?? 0) + tx.amount);
    });

    return Array.from(byCategory.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([category, amount]) => ({ category, amount }));
  }, [transactions]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <PageHeader
        title="Budget"
        subtitle={`Tracking for ${format(new Date(), 'MMMM yyyy')}`}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-lg)' }}>
        <BudgetCard />

        <Card>
          <h3 style={{ marginBottom: 'var(--space-md)' }}>This Month by Category</h3>
          {monthlyBreakdown.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No expenses this month yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              {monthlyBreakdown.map(({ category, amount }) => (
                <div
                  key={category}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 'var(--space-sm) 0',
                    borderBottom: '1px solid var(--border-light)',
                  }}
                >
                  <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{category}</span>
                  <span
                    style={{
                      fontWeight: 600,
                      color: 'var(--expense-color)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {formatCurrency(amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </motion.div>
  );
}
