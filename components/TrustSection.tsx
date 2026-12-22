'use client'

import React from 'react'
import Link from 'next/link'
import { Check, ShieldCheck, ShoppingBag, Store } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

const ICONS = [ShoppingBag, Store, ShieldCheck]

export function TrustSection() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].trust
  const links = [
    { href: '/dhamen', label: COPY[locale].value.buyers.cta },
    { href: '/sellers', label: COPY[locale].value.sellers.cta },
    { href: '/privacy', label: t.privacyLink },
  ]

  return (
    <section className="bg-mist">
      <div className="site-container py-12 sm:py-24">
        <h2 className="section-title">{t.title}</h2>
        <p className="mt-3 text-lg text-muted max-w-2xl">{t.intro}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {t.cards.map((card, i) => {
            const Icon = ICONS[i]
            return (
              <div key={card.title} className="rounded-3xl bg-white p-7 flex flex-col">
                <span className="w-12 h-12 rounded-2xl bg-ink text-gold flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">{card.title}</h3>
                <ul className="mt-4 space-y-3 flex-1">
                  {card.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <Check className="w-5 h-5 mt-0.5 shrink-0 text-teal" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link href={links[i].href} className="mt-4 self-start py-2 font-semibold text-teal underline underline-offset-4">
                  {links[i].label}
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
