import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://dinari.com'),
  title: 'Dinari — Portefeuille digital & Paiements sécurisés en Algérie',
  description:
    'Dinari est votre portefeuille digital pour payer par carte CIB et Edahabia via SATIM, envoyer de l’argent instantanément et acheter en ligne avec la garantie que votre argent est protégé jusqu’à la livraison.',
  applicationName: 'Dinari',
  authors: [{ name: 'Dinari' }],
  keywords: [
    'Dinari',
    'Fintech Algérie',
    'Portefeuille digital',
    'Paiement CIB',
    'Carte Edahabia',
    'SATIM',
    'Paiement en ligne Algérie',
    'Achat protégé',
    'Séquestre',
    'Transfert d argent instantané',
  ],
  openGraph: {
    title: 'Dinari — Portefeuille digital & Paiements sécurisés en Algérie',
    description:
      'Gérez votre argent, payez par carte CIB/Edahabia, transférez instantanément et achetez sur la marketplace en toute confiance.',
    type: 'website',
    locale: 'fr_DZ',
    siteName: 'Dinari',
    images: [
      {
        url: '/images/dinari-logo.png',
        width: 962,
        height: 742,
        alt: 'Dinari Algérie',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dinari — Portefeuille digital & Paiements sécurisés en Algérie',
    description:
      'Payez par carte CIB/Edahabia, transférez instantanément et profitez d’achats protégés avec séquestre jusqu’à livraison.',
    images: ['/images/dinari-logo.png'],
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
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#001428',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased bg-white text-[#1A1A1A]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
