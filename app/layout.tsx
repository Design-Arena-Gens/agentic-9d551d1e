import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Fashion Store - Premium Clothing & Apparel',
  description: 'Discover the latest trends in fashion. Shop our curated collection of premium clothing, shoes, and accessories.',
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
