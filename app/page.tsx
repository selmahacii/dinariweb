'use client'

import React from 'react'
import Link from 'next/link'
import { AccountLink } from '@/components/AccountLink'
import { ArrowDown, Check, Plus, ShieldCheck } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell } from '@/components/PageShell'
import { PhoneMockup } from '@/components/PhoneMockup'
import { ServiceExplorer } from '@/components/ServiceExplorer'
import { StatusBoard } from '@/components/StatusBoard'
import { TrustSection } from '@/components/TrustSection'
import { MoneyFlow } from '@/components/MoneyFlow'

export default function HomePage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]

  return (
    <PageShell>
      <section className="dinari-brand text-white overflow-x-clip">
        <div className="site-container pt-24 pb-12 sm:pt-32 sm:pb-24 grid gap-12 lg:gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <h1 className="font-heading text-4xl sm:text-[3.4rem] font-semibold leading-[1.1] text-balance">{t.home.title}</h1>
            <p className="mt-5 text-lg text-white/85 max-w-xl leading-relaxed">{t.home.subtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <AccountLink className="btn btn-gold" />
              <a href="#services" className="btn btn-ghost gap-2">
                {t.home.ctaServices}
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
            <p className="mt-6 text-sm text-white/75">{t.home.note}</p>
          </div>
          <PhoneMockup autoPlay floating />
        </div>
      </section>

      <section className="bg-ink text-white border-t border-white/10" aria-label={t.footer.tagline}>
        <ul className="site-container py-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.trustBar.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-snug">
              <ShieldCheck className="w-5 h-5 shrink-0 text-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <ServiceExplorer />

      <StatusBoard />

      <section className="site-container py-12 sm:py-24">
        <h2 className="section-title">{t.problem.title}</h2>
        <p className="mt-3 text-lg text-muted max-w-2xl">{t.problem.intro}</p>
        <div className="mt-10 hidden md:grid grid-cols-2 gap-10 pb-3 font-heading text-lg font-semibold">
          <h3 className="text-muted">{t.problem.before}</h3>
          <h3 className="text-teal">{t.problem.after}</h3>
        </div>
        <ul className="mt-6 md:mt-0 divide-y divide-line border-y border-line">
          {t.problem.rows.map((row) => (
            <li key={row.pain} className="grid gap-2 md:grid-cols-2 md:gap-10 py-5">
              <p className="text-muted"><span className="sr-only">{t.problem.before} : </span>{row.pain}</p>
              <p className="flex gap-3 text-lg font-semibold leading-snug">
                <Check className="w-5 h-5 mt-0.5 shrink-0 text-green" strokeWidth={3} />
                <span><span className="sr-only">{t.problem.after} : </span>{row.fix}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="dinari-brand text-white">
        <div className="site-container py-12 sm:py-24 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="section-title">{t.dhamen.title}</h2>
            <p className="mt-4 text-lg text-white/85 max-w-lg">{t.dhamen.subtitle}</p>
            <Link href="/dhamen" className="btn btn-ghost mt-8">{t.value.buyers.cta}</Link>
          </div>
          <MoneyFlow />
        </div>
      </section>

      <TrustSection />

      <section className="site-container py-12 sm:py-24 max-w-3xl">
        <h2 className="section-title">{t.faq.title}</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium">
                {item.q}
                <Plus className="w-5 h-5 shrink-0 text-teal transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-5 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="dinari-brand text-white">
        <div className="site-container py-12 sm:py-20 text-center flex flex-col items-center">
          <h2 className="section-title">{t.trust.talkTitle}</h2>
          <p className="mt-4 text-white/85 max-w-xl">{t.trust.talkDesc}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <AccountLink className="btn btn-gold" />
            <a href="mailto:contact@dinarimob.dz" className="btn btn-ghost">{t.trust.write}</a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
