import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, parseISO } from 'date-fns';
import type { Transaction } from '../../types/finance';
import { Card } from '../ui/Card';
import { formatCurrency } from '../../utils/currencyFormatter';

interface SpendingLineProps {
  transactions: Transaction[];
}

export function SpendingLine({ transactions }: SpendingLineProps) {
  const data = useMemo(() => {
    const map = new Map<string, number>();
    transactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => {
        const key = format(parseISO(tx.date), 'yyyy-MM');
        map.set(key, (map.get(key) ?? 0) + tx.amount);
      });
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, total]) => ({
        month: format(parseISO(month + '-01'), 'MMM yy'),
        total,
      }));
  }, [transactions]);

  if (data.length === 0) {
    return (
      <Card>
        <h3 style={{ marginBottom: 'var(--space-md)' }}>Monthly Spending Trend</h3>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--space-xl) 0' }}>
          No expense data yet
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <h3 style={{ marginBottom: 'var(--space-md)' }}>Monthly Spending Trend</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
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
          <Line
            type="monotone"
            dataKey="total"
            stroke="var(--accent)"
            strokeWidth={2.5}
            dot={{ fill: 'var(--accent)', strokeWidth: 0, r: 4 }}
            activeDot={{ r: 6, fill: 'var(--accent-hover)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
