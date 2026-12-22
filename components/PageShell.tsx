'use client'

import React from 'react'
import { useSiteLocale } from '@/components/LocaleProvider'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

export function PageShell({ children }: { children: React.ReactNode }) {
  const { isRtl } = useSiteLocale()
  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-white">
      <SiteNavbar />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}

export function PageHero({ title, subtitle, children }: { title: string; subtitle: string; children?: React.ReactNode }) {
  return (
    <section className="dinari-brand text-white">
      <div className="site-container pt-32 pb-14 sm:pt-40 sm:pb-20">
        <h1 className="font-heading text-4xl sm:text-5xl font-semibold leading-[1.12] max-w-3xl text-balance">{title}</h1>
        <p className="mt-5 text-lg text-white/85 max-w-2xl leading-relaxed">{subtitle}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}
