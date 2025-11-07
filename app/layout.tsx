import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bitcoin Halving Cycle Analysis',
  description: 'Backtest analysis of Bitcoin price data around halving events',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
