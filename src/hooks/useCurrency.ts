import { useCallback, useEffect, useState } from 'react';
import { getExchangeRates, type ExchangeRates } from '../services/exchangeRate';
import { formatCurrency } from '../utils/currencyFormatter';

export function useCurrency() {
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getExchangeRates()
      .then((data) => {
        if (!cancelled) setRates(data);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const convert = useCallback(
    (amount: number, from: string, to: string): number | null => {
      if (!rates) return null;
      const fromRate = from === 'INR' ? 1 : rates[from];
      const toRate = to === 'INR' ? 1 : rates[to];
      if (!fromRate || !toRate) return null;
      return (amount / fromRate) * toRate;
    },
    [rates],
  );

  return { rates, loading, error, convert, format: formatCurrency };
}
