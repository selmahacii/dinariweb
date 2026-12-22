'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowDown, Check, Plus } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell } from '@/components/PageShell'
import { PhoneMockup } from '@/components/PhoneMockup'
import { ServiceExplorer } from '@/components/ServiceExplorer'
import { Partners } from '@/components/Partners'
import { TrustSection } from '@/components/TrustSection'
import { MoneyFlow } from '@/components/MoneyFlow'
import { SocialLinks } from '@/components/SocialLinks'
import { DinariLogo } from '@/components/DinariMark'

export default function HomePage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]
  const audiences = [
    { ...t.value.buyers, href: '/dhamen' },
    { ...t.value.sellers, href: '/sellers' },
  ]

  return (
    <PageShell>
      <section className="dinari-brand text-white overflow-x-clip">
        <div className="site-container pt-28 pb-16 sm:pt-32 sm:pb-24 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <DinariLogo className="text-5xl sm:text-6xl" />
            <h1 className="mt-8 font-heading text-4xl sm:text-[3.4rem] font-semibold leading-[1.1] text-balance">{t.home.title}</h1>
            <p className="mt-5 text-lg text-white/85 max-w-xl leading-relaxed">{t.home.subtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#services" className="btn btn-gold gap-2">
                {t.home.ctaServices}
                <ArrowDown className="w-4 h-4" />
              </a>
              <Link href="/sellers" className="btn btn-ghost">{t.home.ctaSell}</Link>
            </div>
            <p className="mt-6 text-sm text-white/75">{t.home.note}</p>
          </div>
          <PhoneMockup autoPlay floating />
        </div>
      </section>

      <ServiceExplorer />

      <Partners />

      <section className="site-container py-16 sm:py-24">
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
        <div className="site-container py-16 sm:py-24 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="section-title">{t.dhamen.title}</h2>
            <p className="mt-4 text-lg text-white/85 max-w-lg">{t.dhamen.subtitle}</p>
            <Link href="/dhamen" className="btn btn-ghost mt-8">{t.value.buyers.cta}</Link>
          </div>
          <MoneyFlow />
        </div>
      </section>

      <TrustSection />

      <section className="site-container py-16 sm:py-24">
        <h2 className="section-title">{t.value.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {audiences.map((a) => (
            <div key={a.href} className="rounded-3xl bg-mist p-7 sm:p-10 flex flex-col">
              <h3 className="font-heading text-2xl font-semibold">{a.title}</h3>
              <ul className="mt-5 space-y-3 flex-1">
                {a.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="w-5 h-5 mt-0.5 shrink-0 text-teal" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={a.href} className="btn btn-ink mt-8 self-start">{a.cta}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="site-container pb-16 sm:pb-24 max-w-3xl">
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
        <div className="site-container py-16 sm:py-20 text-center flex flex-col items-center">
          <DinariLogo className="text-4xl" />
          <h2 className="mt-6 font-heading text-3xl sm:text-5xl font-semibold">{t.final.title}</h2>
          <p className="mt-4 text-white/85">{t.final.desc}</p>
          <Link href="/contact" className="btn btn-gold mt-8">{t.final.primary}</Link>
          <p className="mt-10 mb-3 font-medium">{t.social.title}</p>
          <SocialLinks className="justify-center" />
        </div>
      </section>
    </PageShell>
  )
}
