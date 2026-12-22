'use client'

import React from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell } from '@/components/PageShell'
import { MoneyFlow } from '@/components/MoneyFlow'
import { AppScreenshot } from '@/components/AppScreenshot'
import { StatusBoard } from '@/components/StatusBoard'

export default function HomePage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]
  const sides = [
    { title: t.problem.buyerTitle, rows: t.problem.buyer },
    { title: t.problem.sellerTitle, rows: t.problem.seller },
  ]

  return (
    <PageShell>
      <section className="dinari-brand text-white">
        <div className="site-container pt-28 pb-16 sm:pt-36 sm:pb-24 grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <h1 className="font-heading text-[2.5rem] sm:text-6xl font-semibold leading-[1.08] text-balance">{t.home.title}</h1>
            <p className="mt-6 text-lg text-white/85 max-w-xl leading-relaxed">{t.home.subtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/dhamen" className="btn btn-gold">{t.home.ctaBuy}</Link>
              <Link href="/sellers" className="btn btn-ghost">{t.home.ctaSell}</Link>
            </div>
            <p className="mt-6 text-sm text-white/70">{t.home.note}</p>
          </div>
          <MoneyFlow />
        </div>
      </section>

      <section className="site-container py-16 sm:py-24">
        <h2 className="section-title max-w-3xl">{t.problem.title}</h2>
        <p className="mt-4 text-lg text-muted max-w-2xl">{t.problem.intro}</p>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {sides.map((side) => (
            <div key={side.title}>
              <h3 className="font-heading text-xl font-semibold text-teal">{side.title}</h3>
              <ul className="mt-2 divide-y divide-line">
                {side.rows.map((row) => (
                  <li key={row.pain} className="py-5">
                    <p className="text-lg font-medium leading-snug">{row.pain}</p>
                    <p className="mt-3 border-s-4 border-lime ps-3 text-muted">
                      <strong className="text-ink font-semibold">{t.problem.withLabel}{locale === 'fr' ? '\u00a0: ' : ': '}</strong>
                      {row.fix}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="site-container py-16 sm:py-24 grid gap-12 lg:grid-cols-[1fr_320px] lg:items-center">
          <div>
            <h2 className="section-title">{t.value.title}</h2>
            <div className="mt-8 space-y-8">
              {t.value.items.map((item) => (
                <div key={item.href} className="max-w-xl">
                  <h3 className="font-heading text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-muted">{item.desc}</p>
                  <Link href={item.href} className="mt-2 inline-block font-semibold text-teal underline underline-offset-4">
                    {item.link}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <AppScreenshot />
        </div>
      </section>

      <section className="site-container pt-16 sm:pt-24">
        <div className="rounded-3xl bg-ink text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="section-title">{t.sellerTeaser.title}</h2>
            <p className="mt-3 text-white/80">{t.sellerTeaser.desc}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/sellers" className="btn btn-gold">{t.sellerTeaser.cta}</Link>
            <Link href="/pricing" className="btn btn-ghost">{t.sellerTeaser.priceCta}</Link>
          </div>
        </div>
      </section>

      <StatusBoard />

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
        <div className="site-container py-16 sm:py-20 text-center">
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold">{t.final.title}</h2>
          <p className="mt-4 text-white/85">{t.final.desc}</p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact" className="btn btn-gold">{t.final.primary}</Link>
            <Link href="/track" className="btn btn-ghost">{t.final.secondary}</Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
