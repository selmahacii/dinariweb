'use client'

import React, { useEffect, useState } from 'react'
import { CheckCircle2, Clock } from 'lucide-react'
import type { Locale } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import { SecurityShieldSvg } from '@/components/DinariVisuals'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

export default function SecurityPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const t = COPY[locale].securitySection
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar locale={locale} onLocaleChange={setLocale} />
      <main className="flex-1 pt-28 sm:pt-36 pb-16 site-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">{t.eyebrow}</span>
            <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#001A3B] mt-2 mb-3">
              {t.title}
            </h1>
            <p className="text-base text-[#475569]">{t.subtitle}</p>
          </div>
          <div className="lg:col-span-5">
            <SecurityShieldSvg />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white/95 border border-[#E2E8F0] p-6 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-[#001A3B]">{t.col1Title}</h2>
            {t.col1Points.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-sm font-semibold text-[#001A3B]">{item.title}</div>
                  <p className="text-xs text-[#475569]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-white/95 border border-[#E2E8F0] p-6 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-[#001A3B]">{t.col2Title}</h2>
            {t.col2Items.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-sm font-semibold text-[#001A3B]">{item.title}</div>
                  <p className="text-xs text-[#475569]">{item.badge}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
