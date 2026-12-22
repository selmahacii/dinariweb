'use client'

import React, { useState } from 'react'
import { PRICING_TIERS, type PlanId } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

export function CommissionSimulator() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].pricing
  const [price, setPrice] = useState(3000)
  const [shipping, setShipping] = useState(600)
  const [sales, setSales] = useState(30)
  const [products, setProducts] = useState(5)
  const [chosen, setChosen] = useState<PlanId | null>(null)

  const format = (n: number) =>
    `${new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(Math.round(n))} ${t.currency}`

  // only the plans that can hold this many products
  const costs = PRICING_TIERS.filter((tier) => tier.products === null || products <= tier.products).map((tier) => ({
    tier,
    total: tier.monthlyDzd + tier.serviceFeeDzd + (price * sales * tier.ratePercent) / 100,
  }))
  const best = costs.reduce((a, b) => (b.total < a.total ? b : a))
  const active = costs.find((c) => c.tier.id === chosen) ?? best
  const fee = (price * active.tier.ratePercent) / 100

  const sliders = [
    { id: 'sim-products', label: t.count, value: products, set: setProducts, min: 1, max: 50, step: 1, text: String(products) },
    { id: 'sim-price', label: t.price, value: price, set: setPrice, min: 500, max: 50000, step: 100, text: format(price) },
    { id: 'sim-shipping', label: t.shipping, value: shipping, set: setShipping, min: 0, max: 2000, step: 50, text: format(shipping) },
    { id: 'sim-sales', label: t.sales, value: sales, set: setSales, min: 1, max: 500, step: 1, text: String(sales) },
  ]

  return (
    <section className="bg-mist">
      <div className="site-container py-16 sm:py-20">
        <h2 className="section-title">{t.simTitle}</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-7">
            {sliders.map((s) => (
              <div key={s.id}>
                <div className="flex justify-between gap-3 mb-2">
                  <label htmlFor={s.id} className="font-medium">{s.label}</label>
                  <output className="font-semibold tabular-nums">{s.text}</output>
                </div>
                <input
                  id={s.id}
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.value}
                  onChange={(e) => {
                    s.set(Number(e.target.value))
                    setChosen(null)
                  }}
                  className="w-full dinari-range"
                />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-2">
              {costs.map(({ tier, total }) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setChosen(tier.id)}
                  aria-pressed={active.tier.id === tier.id}
                  className={`rounded-xl p-3 text-start border-2 bg-white ${
                    active.tier.id === tier.id ? 'border-teal' : 'border-transparent hover:border-line'
                  }`}
                >
                  <span className="block font-semibold" dir="ltr">{tier.name}</span>
                  <span className="block text-sm text-muted tabular-nums">{format(total)}</span>
                  {tier.id === best.tier.id && (
                    <span className="mt-1 inline-block rounded-md bg-gold px-2 py-0.5 text-xs font-medium">{t.best}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 sm:p-8 self-start">
            <h3 className="font-heading text-lg font-semibold">{t.perOrder}</h3>
            <dl className="mt-4 divide-y divide-line">
              {[
                [t.buyerPays, format(price + shipping)],
                [t.carrier, format(shipping)],
                [`${t.fee} (${active.tier.ratePercent}%)`, format(fee)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-2 rounded-2xl bg-teal text-white p-5">
              <p className="text-sm text-white/80">{t.you}</p>
              <p className="font-heading text-4xl font-semibold tabular-nums">{format(price - fee)}</p>
            </div>
            <p className="mt-5 text-sm text-muted">{t.monthly}</p>
            <p className="font-heading text-2xl font-semibold tabular-nums">{format(active.total)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
