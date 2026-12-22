'use client'

import React from 'react'
import Link from 'next/link'
import { AccountLink } from '@/components/AccountLink'
import { AlertCircle } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell } from '@/components/PageShell'
import { MoneyFlow } from '@/components/MoneyFlow'

export default function DhamenPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]

  return (
    <PageShell>
      <section className="dinari-brand text-white">
        <div className="site-container pt-32 pb-16 sm:pt-40 sm:pb-20 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold leading-[1.12] text-balance">{t.dhamen.title}</h1>
            <p className="mt-5 text-lg text-white/85 leading-relaxed">{t.dhamen.subtitle}</p>
          </div>
          <MoneyFlow />
        </div>
      </section>

      <section className="site-container max-w-3xl py-16 sm:py-24">
        <h2 className="section-title">{t.dhamen.stepsTitle}</h2>
        <ol className="mt-10">
          {t.dhamen.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0">
              {i < t.dhamen.steps.length - 1 && <span aria-hidden="true" className="absolute start-[19px] top-10 bottom-0 w-0.5 bg-line" />}
              <span className="w-10 h-10 shrink-0 rounded-full bg-teal text-white font-semibold flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="font-heading text-xl font-semibold">{step.title}</h3>
                <p className="mt-1 text-muted">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-2xl bg-[#FFF6CC] p-6 flex gap-4">
          <AlertCircle className="w-6 h-6 shrink-0 text-[#8A6300]" />
          <div>
            <h3 className="font-semibold">{t.dhamen.warnTitle}</h3>
            <p className="mt-1">{t.dhamen.warn}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/track" className="btn btn-ink">{t.nav.track}</Link>
          <AccountLink className="btn btn-outline" />
        </div>
      </section>
    </PageShell>
  )
}
