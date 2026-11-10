import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dinari — Everyday Finance. Protected Transactions. Smarter Business.',
  description: 'Dinari connects everyday finance, business management, and trusted digital commerce with built-in programmable escrow.',
  generator: 'v0.app',
  openGraph: {
    title: 'Dinari — Everyday Finance. Protected Transactions. Smarter Business.',
    description: 'Connecting everyday finance, business management, and trusted commerce.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/images/dinari-logo.png',
      },
      {
        url: '/favicon.png',
      },
    ],
    apple: '/images/dinari-logo.png',
    shortcut: '/images/dinari-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
