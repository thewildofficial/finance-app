import { useMemo } from 'react';
import { startOfMonth, endOfMonth, parseISO, isWithinInterval } from 'date-fns';
import { useFinance } from '../context/FinanceContext';

export function useBudget() {
  const { transactions, budget, setMonthlyBudget } = useFinance();

  const stats = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const monthlyExpenses = transactions
      .filter(
        (tx) =>
          tx.type === 'expense' &&
          isWithinInterval(parseISO(tx.date), { start: monthStart, end: monthEnd }),
      )
      .reduce((sum, tx) => sum + tx.amount, 0);

    const remaining = budget.monthlyBudget - monthlyExpenses;
    const percentUsed =
      budget.monthlyBudget > 0
        ? Math.round((monthlyExpenses / budget.monthlyBudget) * 100)
        : 0;

    return {
      monthlyBudget: budget.monthlyBudget,
      totalSpending: monthlyExpenses,
      remaining,
      percentUsed,
      isOverBudget: remaining < 0,
    };
  }, [transactions, budget]);

  return { ...stats, setMonthlyBudget };
}
