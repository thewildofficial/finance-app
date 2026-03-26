import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { useFinance } from '../context/FinanceContext';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { PageHeader } from '../components/layout/PageHeader';
import type { Transaction } from '../types/finance';

export function AddTransactionPage() {
  const { addTransaction } = useFinance();
  const navigate = useNavigate();

  const handleSubmit = (tx: Transaction) => {
    addTransaction(tx);
    toast.success('Transaction added!');
    navigate('/transactions');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <PageHeader
        title="Add Transaction"
        subtitle="Record a new income or expense"
      />
      <TransactionForm onSubmit={handleSubmit} onCancel={() => navigate('/transactions')} />
    </motion.div>
  );
}
