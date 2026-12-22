import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cairo, Outfit } from 'next/font/google'
import { LocaleProvider } from '@/components/LocaleProvider'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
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
  title: 'Dinari : achetez et vendez en confiance en Algérie',
  description:
    'Dinari garde l’argent de la commande jusqu’à la réception du colis. Paiement protégé, wallet en dinars et boutique en ligne avec livraison vers les 58 wilayas.',
  applicationName: 'Dinari',
  authors: [{ name: 'Dinari' }],
  keywords: ['Dinari', 'paiement protégé Algérie', 'acheter en ligne Algérie', 'boutique en ligne 58 wilayas', 'ضامن', 'محفظة دينار'],
  openGraph: {
    title: 'Dinari : le vendeur est payé quand vous avez votre colis',
    description: 'Paiement protégé, wallet en dinars et boutiques en ligne pour les 58 wilayas.',
    type: 'website',
    locale: 'fr_DZ',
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
    title: 'Dinari : le vendeur est payé quand vous avez votre colis',
    description: 'Paiement protégé, wallet en dinars et boutiques en ligne pour les 58 wilayas.',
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
  themeColor: '#06283A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${outfit.variable} ${cairo.variable} scroll-smooth`}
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
