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
  title: 'Dinari : wallet, boutiques et paiement protégé en Algérie',
  description:
    'Envoyez de l’argent, payez par QR code, vendez en ligne, suivez vos colis et achetez avec le paiement protégé Dhamen.',
  applicationName: 'Dinari',
  authors: [{ name: 'Dinari' }],
  keywords: ['Dinari', 'paiement protégé Algérie', 'acheter en ligne Algérie', 'boutique en ligne 58 wilayas', 'ضامن', 'محفظة دينار'],
  openGraph: {
    title: 'Dinari : vos dinars, vos achats et vos ventes en une application',
    description: 'Paiement protégé, wallet en dinars et boutiques en ligne pour les 58 wilayas.',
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
    title: 'Dinari : vos dinars, vos achats et vos ventes en une application',
    description: 'Paiement protégé, wallet en dinars et boutiques en ligne pour les 58 wilayas.',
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
