import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBarChart2 } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';
import { PageHeader } from '../components/layout/PageHeader';
import { EmptyState } from '../components/ui/EmptyState';
import { CategoryPie } from '../components/charts/CategoryPie';
import { SpendingLine } from '../components/charts/SpendingLine';
import { IncomeExpenseBar } from '../components/charts/IncomeExpenseBar';
import { Card } from '../components/ui/Card';
import { formatCurrency } from '../utils/currencyFormatter';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function AnalyticsPage() {
  const { transactions } = useFinance();
  const navigate = useNavigate();

  const summary = useMemo(() => {
    const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { totalIncome, totalExpenses, net: totalIncome - totalExpenses };
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div>
        <PageHeader title="Analytics" subtitle="Deep dive into your finances" />
        <EmptyState
          icon={<FiBarChart2 />}
          title="No data to analyze"
          description="Add some transactions to see beautiful charts and insights."
          actionLabel="Add Transaction"
          onAction={() => navigate('/transactions/new')}
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Deep dive into your finances" />

      <motion.div variants={container} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        {/* Summary row */}
        <motion.div variants={item}>
          <Card>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-lg)', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Total Income</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--income-color)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  {formatCurrency(summary.totalIncome)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Total Expenses</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--expense-color)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  {formatCurrency(summary.totalExpenses)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Net Balance</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: summary.net >= 0 ? 'var(--income-color)' : 'var(--expense-color)', fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                  {formatCurrency(summary.net)}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Charts grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 'var(--space-lg)' }}>
          <motion.div variants={item}>
            <CategoryPie transactions={transactions} />
          </motion.div>
          <motion.div variants={item}>
            <SpendingLine transactions={transactions} />
          </motion.div>
        </div>

        <motion.div variants={item}>
          <IncomeExpenseBar transactions={transactions} />
        </motion.div>
      </motion.div>
    </div>
  );
}
