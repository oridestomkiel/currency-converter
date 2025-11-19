'use client';

import { useState, useEffect } from 'react';
import {
  convertCurrency,
  formatCurrency,
  getCurrencySymbol,
  getCurrencyName,
  POPULAR_CURRENCIES,
  type CachedRates,
} from '@/lib/currency';

interface CurrencyConverterProps {
  initialRates: CachedRates;
}

export default function CurrencyConverter({ initialRates }: CurrencyConverterProps) {
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('BRL');
  const [rates, setRates] = useState<CachedRates>(initialRates);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date(initialRates.timestamp));

  const convertedAmount = amount && !isNaN(parseFloat(amount))
    ? convertCurrency(parseFloat(amount), fromCurrency, toCurrency, rates)
    : 0;

  const refreshRates = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/rates?refresh=true');
      const newRates = await response.json();
      setRates(newRates);
      setLastUpdate(new Date(newRates.timestamp));
    } catch (error) {
      console.error('Error refreshing rates:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const exchangeRate = rates.rates[toCurrency] / rates.rates[fromCurrency];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 animate-slide-up">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* From Currency */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            De
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 pr-20 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-lg"
              placeholder="0.00"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
              {getCurrencySymbol(fromCurrency)}
            </div>
          </div>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          >
            {POPULAR_CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency} - {getCurrencyName(currency)}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="hidden md:flex items-center justify-center">
          <button
            onClick={swapCurrencies}
            className="p-3 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 rounded-full hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
            aria-label="Trocar moedas"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </button>
        </div>

        {/* To Currency */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Para
          </label>
          <div className="relative">
            <input
              type="text"
              value={convertedAmount.toFixed(2)}
              readOnly
              className="w-full px-4 py-3 pr-20 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 dark:text-white text-lg font-semibold"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
              {getCurrencySymbol(toCurrency)}
            </div>
          </div>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          >
            {POPULAR_CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency} - {getCurrencyName(currency)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mobile Swap Button */}
      <div className="md:hidden flex justify-center mb-6">
        <button
          onClick={swapCurrencies}
          className="px-6 py-2 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 rounded-full hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors flex items-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
          Trocar
        </button>
      </div>

      {/* Exchange Rate Info */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Taxa de câmbio</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
          </span>
        </div>
      </div>

      {/* Refresh Button */}
      <button
        onClick={refreshRates}
        disabled={isLoading}
        className="w-full py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Atualizando...
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Atualizar Taxas
          </>
        )}
      </button>

      {/* Popular Conversions */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Conversões populares
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { from: 'USD', to: 'BRL' },
            { from: 'EUR', to: 'BRL' },
            { from: 'GBP', to: 'BRL' },
            { from: 'USD', to: 'EUR' },
          ].map((pair) => {
            const rate = rates.rates[pair.to] / rates.rates[pair.from];
            return (
              <button
                key={`${pair.from}-${pair.to}`}
                onClick={() => {
                  setFromCurrency(pair.from);
                  setToCurrency(pair.to);
                }}
                className="p-2 text-left bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {pair.from} → {pair.to}
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">
                  {rate.toFixed(4)}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
