import { fetchExchangeRates } from '@/lib/currency';
import CurrencyConverter from './components/CurrencyConverter';

export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  // Fetch initial rates on the server
  const initialRates = await fetchExchangeRates();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            Conversor de Moedas
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Taxas de câmbio atualizadas em tempo real
          </p>
        </div>

        <CurrencyConverter initialRates={initialRates} />

        <footer className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            {initialRates.cached ? (
              <span className="text-amber-600 dark:text-amber-400">
                ⚠️ Modo offline - Usando taxas em cache
              </span>
            ) : (
              <span className="text-green-600 dark:text-green-400">
                ✓ Taxas atualizadas
              </span>
            )}
          </p>
          <p className="mt-2">
            Última atualização: {new Date(initialRates.timestamp).toLocaleString('pt-BR')}
          </p>
        </footer>
      </div>
    </main>
  );
}
