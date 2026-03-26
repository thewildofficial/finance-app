import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiStar } from 'react-icons/fi';
import { useFinance } from '../context/FinanceContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { BudgetCard } from '../components/budget/BudgetCard';
import { CategoryPie } from '../components/charts/CategoryPie';
import { formatCurrency } from '../utils/currencyFormatter';
import { useCurrency } from '../hooks/useCurrency';
import { POPULAR_CURRENCIES } from '../services/exchangeRate';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function Dashboard() {
  const { transactions } = useFinance();
  const navigate = useNavigate();
  const { rates, loading: ratesLoading } = useCurrency();

  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter((tx) => tx.type === 'income')
      .reduce((s, tx) => s + tx.amount, 0);
    const totalExpenses = transactions
      .filter((tx) => tx.type === 'expense')
      .reduce((s, tx) => s + tx.amount, 0);
    const netBalance = totalIncome - totalExpenses;

    const categoryMap = new Map<string, number>();
    transactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => categoryMap.set(tx.category, (categoryMap.get(tx.category) ?? 0) + tx.amount));
    let topCategory = '—';
    let topAmount = 0;
    categoryMap.forEach((val, key) => {
      if (val > topAmount) {
        topAmount = val;
        topCategory = key;
      }
    });

    return { totalIncome, totalExpenses, netBalance, topCategory, topAmount };
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div>
        <PageHeader title="Dashboard" subtitle="Your financial overview at a glance" />
        <EmptyState
          icon={<FiDollarSign />}
          title="Welcome to Rosé Finance"
          description="Start by adding your first transaction to see your financial insights come to life."
          actionLabel="Add Transaction"
          onAction={() => navigate('/transactions/new')}
        />
      </div>
    );
  }

  const kpis = [
    { label: 'Total Income', value: formatCurrency(stats.totalIncome), icon: <FiTrendingUp />, color: 'var(--income-color)' },
    { label: 'Total Expenses', value: formatCurrency(stats.totalExpenses), icon: <FiTrendingDown />, color: 'var(--expense-color)' },
    { label: 'Net Balance', value: formatCurrency(stats.netBalance), icon: <FiDollarSign />, color: stats.netBalance >= 0 ? 'var(--income-color)' : 'var(--expense-color)' },
    { label: 'Top Category', value: stats.topCategory, icon: <FiStar />, color: 'var(--gold-500)' },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Your financial overview at a glance"
        action={<Button onClick={() => navigate('/transactions/new')}>+ Add Transaction</Button>}
      />

      <motion.div variants={container} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        {/* KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-md)' }}>
          {kpis.map((kpi) => (
            <motion.div key={kpi.label} variants={item}>
              <Card>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                  <span style={{ color: kpi.color, fontSize: '1.125rem', display: 'flex' }}>{kpi.icon}</span>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{kpi.label}</span>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', fontStyle: 'italic', color: kpi.color }}>
                  {kpi.value}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Budget + Pie side by side */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-md)' }}>
          <motion.div variants={item}>
            <BudgetCard />
          </motion.div>
          <motion.div variants={item}>
            <CategoryPie transactions={transactions} />
          </motion.div>
        </div>

        {/* Exchange rates widget */}
        <motion.div variants={item}>
          <Card>
            <h3 style={{ marginBottom: 'var(--space-md)' }}>Exchange Rates (base INR)</h3>
            {ratesLoading ? (
              <p style={{ color: 'var(--text-muted)' }}>Loading rates...</p>
            ) : rates ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
                {POPULAR_CURRENCIES.map((code) => (
                  <div key={code} style={{ minWidth: '100px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>INR → {code}</div>
                    <div style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                      {rates[code]?.toFixed(4) ?? '—'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>Could not load exchange rates</p>
            )}
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
