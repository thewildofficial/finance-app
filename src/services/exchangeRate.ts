import { apiClient } from './api';

const EXCHANGE_RATE_BASE_URL = 'https://api.exchangerate-api.com/v4/latest/INR';

export type ExchangeRates = Record<string, number>;

interface ExchangeRateResponse {
  base: string;
  date: string;
  rates: ExchangeRates;
}

let cachedRates: ExchangeRates | null = null;

export async function getExchangeRates(): Promise<ExchangeRates> {
  if (cachedRates) return cachedRates;

  const { data } = await apiClient.get<ExchangeRateResponse>(EXCHANGE_RATE_BASE_URL);
  cachedRates = data.rates;
  return data.rates;
}

export const POPULAR_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD'] as const;
