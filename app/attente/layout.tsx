import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Liste d’attente Dinari',
  description: 'Inscrivez-vous pour être prévenu de l’ouverture de l’application Dinari.',
  alternates: { canonical: '/attente' },
}

export default function WaitlistLayout({ children }: { children: React.ReactNode }) {
  return children
}
