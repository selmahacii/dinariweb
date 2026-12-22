'use client'

import React from 'react'
import Link from 'next/link'
import { Check, Mail, ShieldCheck, ShoppingBag, Store } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

const ICONS = [ShoppingBag, Store, ShieldCheck]

export function TrustSection() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].trust

  return (
    <section className="bg-mist">
      <div className="site-container py-16 sm:py-24">
        <h2 className="section-title">{t.title}</h2>
        <p className="mt-3 text-lg text-muted max-w-2xl">{t.intro}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {t.cards.map((card, i) => {
            const Icon = ICONS[i]
            return (
              <div key={card.title} className="rounded-3xl bg-white p-7">
                <span className="w-12 h-12 rounded-2xl bg-ink text-gold flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">{card.title}</h3>
                <ul className="mt-4 space-y-3">
                  {card.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <Check className="w-5 h-5 mt-0.5 shrink-0 text-teal" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
        <Link href="/privacy" className="mt-6 inline-block font-semibold text-teal underline underline-offset-4">
          {t.privacyLink}
        </Link>

        <div className="mt-10 rounded-3xl bg-ink text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-2xl font-semibold">{t.talkTitle}</h3>
            <p className="mt-2 text-white/80 max-w-xl">{t.talkDesc}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/contact" className="btn btn-gold">{t.form}</Link>
            <a href="mailto:contact@dinarimob.dz" className="btn btn-ghost gap-2">
              <Mail className="w-4 h-4" />
              {t.write}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
