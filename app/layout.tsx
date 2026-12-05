import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cairo, Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { LocaleProvider } from '@/components/LocaleProvider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dinarimob.dz'),
  title: 'Dinari — Algeria’s Protected Digital Wallet, Escrow & 58-Wilaya Commerce Platform',
  description:
    'Dinari unites DZD digital wallets, instant P2P & QR transfers, Dhamen escrow-protected shopping, and 2-minute merchant storefronts across all 58 Algerian wilayas — with zero commission on delivery fees.',
  applicationName: 'Dinari',
  authors: [{ name: 'Dinari' }],
  keywords: [
    'Dinari Algeria',
    'Digital wallet Algeria DZD',
    'Escrow payment Algeria',
    'Dhamen buyer protection',
    'Online storefront 58 wilayas',
    'Zero commission shipping ecommerce Algeria',
    'Track Dinari parcel',
  ],
  openGraph: {
    title: 'Dinari — Pay Protected. Sell Everywhere Across Algeria.',
    description:
      'Digital DZD wallet, Dhamen escrow protection until parcel delivery confirmation, instant P2P transfers, and 58-wilaya merchant storefronts.',
    type: 'website',
    locale: 'en_DZ',
    siteName: 'Dinari',
    url: 'https://www.dinarimob.dz',
    images: [
      {
        url: '/images/dinari-logo.png',
        width: 962,
        height: 742,
        alt: 'Dinari Algeria',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dinari — Pay Protected. Sell Everywhere Across Algeria.',
    description:
      'Protected DZD wallet, escrow commerce, instant QR transfers, and 58-wilaya storefronts with 0% commission on shipping.',
    images: ['/images/dinari-logo.png'],
  },
  icons: {
    icon: [
      { url: '/images/dinari-logo.png' },
      { url: '/favicon.png' },
    ],
    apple: '/images/dinari-logo.png',
    shortcut: '/images/dinari-logo.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FFFFFF',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${cairo.variable} scroll-smooth`}
    >
      <body className="antialiased bg-white text-[#0F172A]">
        <LocaleProvider>{children}</LocaleProvider>
        {process.env.NODE_ENV === 'production' && Boolean(process.env.VERCEL) && (
          <Analytics />
        )}
      </body>
    </html>
  )
}
