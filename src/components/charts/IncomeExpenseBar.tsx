import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { format, parseISO } from 'date-fns';
import type { Transaction } from '../../types/finance';
import { Card } from '../ui/Card';
import { formatCurrency } from '../../utils/currencyFormatter';

interface IncomeExpenseBarProps {
  transactions: Transaction[];
}

export function IncomeExpenseBar({ transactions }: IncomeExpenseBarProps) {
  const data = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    transactions.forEach((tx) => {
      const key = format(parseISO(tx.date), 'yyyy-MM');
      const entry = map.get(key) ?? { income: 0, expense: 0 };
      entry[tx.type] += tx.amount;
      map.set(key, entry);
    });
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, vals]) => ({
        month: format(parseISO(month + '-01'), 'MMM yy'),
        Income: vals.income,
        Expense: vals.expense,
      }));
  }, [transactions]);

  if (data.length === 0) {
    return (
      <Card>
        <h3 style={{ marginBottom: 'var(--space-md)' }}>Income vs Expense</h3>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--space-xl) 0' }}>
          No transaction data yet
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <h3 style={{ marginBottom: 'var(--space-md)' }}>Income vs Expense</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
          <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
          <Tooltip
            formatter={(value) => formatCurrency(Number(value))}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          />
          <Legend />
          <Bar dataKey="Income" fill="var(--income-color)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Expense" fill="var(--expense-color)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
