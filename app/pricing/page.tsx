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
  const number = (n: number) => n.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US')

  return (
    <PageShell>
      <PageHero title={t.pricing.title} subtitle={t.pricing.subtitle} />
      <CommissionSimulator />

      <section className="site-container py-16 sm:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const p = t.pricing
            const features = [
              tier.products === null ? p.uProducts : `${tier.products} ${p.products}`,
              tier.stores === null ? p.uStores : tier.stores === 0 ? p.noStore : `${tier.stores} ${p.stores}`,
              tier.landingPages === null ? p.uPages : tier.landingPages === 1 ? p.onePage : `${tier.landingPages} ${p.pages}`,
            ]
            return (
              <div key={tier.id} className="rounded-3xl border border-line p-6 flex flex-col">
                <h2 className="font-heading text-xl font-semibold text-teal" dir="ltr">{tier.name}</h2>
                <p className="mt-3">
                  <span className="font-heading text-4xl font-semibold tabular-nums">{number(tier.monthlyDzd)}</span>{' '}
                  <span className="text-sm text-muted">{p.perMonth}</span>
                </p>
                <p className="mt-1 text-sm text-muted min-h-10">
                  {tier.monthlyDzd === 0 ? p.nofee : `${number(tier.monthlyDzd + tier.serviceFeeDzd)} ${p.currency} ${p.total}`}
                </p>
                <p className="mt-4 rounded-xl bg-mist px-3 py-2 font-semibold">
                  <span dir="ltr">{tier.ratePercent}%</span> {p.commission}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-teal" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
        <Link href="/attente" className="btn btn-ink mt-12">{t.sellers.cta}</Link>
      </section>
    </PageShell>
  )
}
