'use client'

import React from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { PRICING_TIERS } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'
import { CommissionSimulator } from '@/components/CommissionSimulator'

export default function PricingPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]

  return (
    <PageShell>
      <PageHero title={t.pricing.title} subtitle={t.pricing.subtitle} />
      <CommissionSimulator />

      <section className="site-container py-16 sm:py-20">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => (
            <div key={tier.id} className="border-t-4 border-teal pt-5">
              <h2 className="font-heading text-xl font-semibold" dir="ltr">{tier.name}</h2>
              <p className="mt-3 font-heading text-4xl font-semibold tabular-nums" dir="ltr">{tier.ratePercent.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US')}%</p>
              <p className="text-sm text-muted">{t.pricing.commission}</p>
              <p className="mt-2 font-semibold">
                {tier.monthlyDzd === 0 ? t.pricing.free : `${tier.monthlyDzd.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US')} ${t.pricing.perMonth}`}
              </p>
              <p className="mt-4 text-sm text-muted">{tier.summary[locale]}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {tier.extraFeatures[locale].map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-teal" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/contact" className="btn btn-ink mt-12">{t.sellers.cta}</Link>
      </section>
    </PageShell>
  )
}
