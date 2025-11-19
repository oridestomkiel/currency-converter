import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Conversor de Moedas - Currency Converter',
  description: 'Conversor de moedas moderno com taxas de câmbio em tempo real',
  keywords: ['conversor', 'moedas', 'câmbio', 'dólar', 'euro', 'real'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
