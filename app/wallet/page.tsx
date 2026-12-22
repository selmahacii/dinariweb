'use client'

import React from 'react'
import { AccountLink } from '@/components/AccountLink'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'
import { PhoneMockup } from '@/components/PhoneMockup'

export default function WalletPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].wallet

  return (
    <PageShell>
      <PageHero title={t.title} subtitle={t.subtitle}>
        <AccountLink className="btn btn-gold" />
      </PageHero>
      <section className="site-container py-12 sm:py-24 grid gap-12 lg:grid-cols-[1fr_360px] overflow-x-clip lg:items-start">
        <div className="grid gap-8 sm:grid-cols-2">
          {t.items.map((item) => (
            <div key={item.title} className="border-t-4 border-lime pt-4">
              <h2 className="font-heading text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
        <PhoneMockup autoPlay />
      </section>
    </PageShell>
  )
}
