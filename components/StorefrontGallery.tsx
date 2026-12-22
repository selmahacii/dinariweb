'use client'

import React, { useState } from 'react'
import { MapPin } from 'lucide-react'
import { STOREFRONT_THEMES } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

export function StorefrontGallery() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].sellers
  const [id, setId] = useState(STOREFRONT_THEMES[0].id)
  const theme = STOREFRONT_THEMES.find((item) => item.id === id) ?? STOREFRONT_THEMES[0]
  const price = `${new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(theme.priceNumber)} ${COPY[locale].pricing.currency}`

  return (
    <section className="bg-mist">
      <div className="site-container py-16 sm:py-20 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">{t.galleryTitle}</h2>
          <p className="mt-3 text-muted">{t.gallerySubtitle}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {STOREFRONT_THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setId(item.id)}
                aria-pressed={id === item.id}
                className={`min-h-11 px-4 rounded-xl text-sm font-medium ${
                  id === item.id ? 'bg-ink text-white' : 'bg-white border border-line hover:border-teal'
                }`}
              >
                {item.name[locale]}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-white border border-line overflow-hidden">
          <div className="px-5 py-3 text-white text-sm font-medium" style={{ backgroundColor: theme.headerBg }} dir="ltr">
            {t.storefrontSlug}
          </div>
          <div className="p-6 space-y-4">
            <div className="h-32 rounded-2xl flex items-center justify-center text-white" style={{ backgroundColor: theme.accentHex }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/products/bag.svg" alt="" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="font-medium">{theme.productTitle[locale]}</p>
              <p className="font-heading text-2xl font-semibold tabular-nums">{price}</p>
              <p className="text-sm text-muted">{theme.subtitle[locale]}</p>
            </div>
            <p className="flex items-center gap-2 text-sm text-muted">
              <MapPin className="w-4 h-4 shrink-0" />
              {t.deliveryLabel}
            </p>
            <div className="rounded-xl py-3 text-center text-white text-sm font-semibold" style={{ backgroundColor: theme.headerBg }}>
              {t.orderCta}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
