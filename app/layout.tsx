import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Alexandria, Kumbh_Sans } from 'next/font/google'
import { LocaleProvider } from '@/components/LocaleProvider'
import './globals.css'

const kumbh = Kumbh_Sans({
  subsets: ['latin'],
  variable: '--font-kumbh',
  display: 'swap',
})

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-alexandria',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dinarimob.dz'),
  title: 'Dinari : boutiques, commandes et suivi en Algérie',
  description:
    'Vendez en ligne, suivez vos commandes et vos colis. Paiement protégé en ouverture pilote. Wallet, QR et factures bientôt.',
  applicationName: 'Dinari',
  authors: [{ name: 'Dinari' }],
  keywords: ['Dinari', 'paiement protégé Algérie', 'acheter en ligne Algérie', 'boutique en ligne 58 wilayas', 'الدفع المحمي', 'محفظة دينار'],
  openGraph: {
    title: 'Dinari : vendez, achetez et suivez en confiance',
    description: 'Boutiques en ligne et suivi de commandes. Paiement protégé en ouverture pilote.',
    type: 'website',
    locale: 'fr_DZ',
    siteName: 'Dinari',
    url: 'https://www.dinarimob.dz',
    images: [
      {
        url: '/images/dinari-mark.png',
        width: 480,
        height: 371,
        alt: 'Dinari Algeria',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dinari : vendez, achetez et suivez en confiance',
    description: 'Boutiques en ligne et suivi de commandes. Paiement protégé en ouverture pilote.',
    images: ['/images/dinari-mark.png'],
  },
  icons: {
    icon: [{ url: '/favicon.png' }, { url: '/icon.png' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#052F4D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${kumbh.variable} ${alexandria.variable} scroll-smooth`}
    >
      <body className="antialiased bg-white text-ink">
        <LocaleProvider>{children}</LocaleProvider>
        {process.env.NODE_ENV === 'production' && Boolean(process.env.VERCEL) && (
          <Analytics />
        )}
      </body>
    </html>
  )
}
