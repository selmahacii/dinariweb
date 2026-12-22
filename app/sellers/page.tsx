'use client'

import React from 'react'
import Link from 'next/link'
import { Check, X } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'
import { StorefrontGallery } from '@/components/StorefrontGallery'
import { CommissionSimulator } from '@/components/CommissionSimulator'

export default function SellersPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]

  return (
    <PageShell>
      <PageHero title={t.sellers.title} subtitle={t.sellers.subtitle}>
        <Link href="/contact" className="btn btn-gold">{t.sellers.cta}</Link>
        <Link href="/pricing" className="btn btn-ghost">{t.nav.pricing}</Link>
      </PageHero>

      <section className="site-container py-16 sm:py-20">
        <div className="hidden md:grid grid-cols-2 gap-8 pb-3 font-heading text-lg font-semibold">
          <h2 className="text-muted">{t.sellers.beforeTitle}</h2>
          <h2 className="text-teal">{t.sellers.afterTitle}</h2>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {t.sellers.rows.map((row) => (
            <li key={row.before} className="grid gap-3 md:grid-cols-2 md:gap-8 py-5">
              <p className="flex gap-3 text-muted">
                <X className="w-5 h-5 mt-0.5 shrink-0" />
                <span><span className="sr-only">{t.sellers.beforeTitle} : </span>{row.before}</span>
              </p>
              <p className="flex gap-3 font-medium">
                <Check className="w-5 h-5 mt-0.5 shrink-0 text-teal" />
                <span><span className="sr-only">{t.sellers.afterTitle} : </span>{row.after}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <StorefrontGallery />
      <div className="[&>section]:bg-white">
        <CommissionSimulator />
      </div>
    </PageShell>
  )
}
