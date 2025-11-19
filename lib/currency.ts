export interface ExchangeRates {
  base: string;
  rates: Record<string, number>;
  timestamp: number;
}

export interface CachedRates extends ExchangeRates {
  cached: boolean;
}

const POPULAR_CURRENCIES = ['USD', 'EUR', 'BRL', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF'];
const CACHE_DURATION = 3600000; // 1 hour in milliseconds

// Fallback rates (updated periodically - last update: 2025-01-01)
const FALLBACK_RATES: ExchangeRates = {
  base: 'USD',
  rates: {
    USD: 1,
    EUR: 0.92,
    BRL: 5.45,
    GBP: 0.79,
    JPY: 144.50,
    CAD: 1.35,
    AUD: 1.48,
    CHF: 0.85,
  },
  timestamp: Date.now(),
};

let ratesCache: CachedRates | null = null;

export async function fetchExchangeRates(forceRefresh = false): Promise<CachedRates> {
  // Return cached rates if valid and not forcing refresh
  if (!forceRefresh && ratesCache && Date.now() - ratesCache.timestamp < CACHE_DURATION) {
    return ratesCache;
  }

  const apiKey = process.env.EXCHANGE_RATE_API_KEY;

  if (!apiKey) {
    console.warn('No API key found, using fallback rates');
    return { ...FALLBACK_RATES, cached: true };
  }

  try {
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`,
      {
        next: { revalidate: 3600 }, // Revalidate every hour
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.result !== 'success') {
      throw new Error('API returned error result');
    }

    // Filter to only popular currencies
    const filteredRates: Record<string, number> = {};
    POPULAR_CURRENCIES.forEach(currency => {
      if (data.conversion_rates[currency]) {
        filteredRates[currency] = data.conversion_rates[currency];
      }
    });

    const rates: CachedRates = {
      base: data.base_code,
      rates: filteredRates,
      timestamp: Date.now(),
      cached: false,
    };

    // Update cache
    ratesCache = rates;

    return rates;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);

    // Return cached rates if available, otherwise fallback
    if (ratesCache) {
      return { ...ratesCache, cached: true };
    }

    return { ...FALLBACK_RATES, cached: true };
  }
}

export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  rates: ExchangeRates
): number {
  if (fromCurrency === toCurrency) {
    return amount;
  }

  const fromRate = rates.rates[fromCurrency];
  const toRate = rates.rates[toCurrency];

  if (!fromRate || !toRate) {
    throw new Error('Currency not supported');
  }

  // Convert to base currency (USD), then to target currency
  const amountInBase = amount / fromRate;
  return amountInBase * toRate;
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    USD: '$',
    EUR: '€',
    BRL: 'R$',
    GBP: '£',
    JPY: '¥',
    CAD: 'C$',
    AUD: 'A$',
    CHF: 'CHF',
  };
  return symbols[currency] || currency;
}

export function getCurrencyName(currency: string): string {
  const names: Record<string, string> = {
    USD: 'Dólar Americano',
    EUR: 'Euro',
    BRL: 'Real Brasileiro',
    GBP: 'Libra Esterlina',
    JPY: 'Iene Japonês',
    CAD: 'Dólar Canadense',
    AUD: 'Dólar Australiano',
    CHF: 'Franco Suíço',
  };
  return names[currency] || currency;
}

export { POPULAR_CURRENCIES };
