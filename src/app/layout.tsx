import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'London Loft Family – Loft Conversions, Extensions & Renovations',
  description:
    'Transform your home with expert loft conversions, extensions, and renovations. Family-owned excellence since 2003. 10-year guarantee. 5-star Google rating.',
  keywords: [
    'loft conversions London',
    'house extensions London',
    'home renovations London',
    'London Loft Family',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
