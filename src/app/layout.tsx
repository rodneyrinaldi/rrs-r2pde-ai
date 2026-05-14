import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'r2pde-ai — Pilot Driven Engineering',
  description:
    'A CLI framework that bridges the gap between architectural intent and AI-generated code. Works with GitHub Copilot.',
  metadataBase: new URL('https://r2pde-ai.rrs.net.br'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'r2pde-ai — Pilot Driven Engineering',
    description:
      'A CLI framework that bridges the gap between architectural intent and AI-generated code.',
    url: 'https://r2pde-ai.rrs.net.br',
    siteName: 'r2pde-ai',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
