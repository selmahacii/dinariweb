'use client'

import React, { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { PRICING_TIERS, type Locale, type PlanId } from '@/lib/dinari-data'
import { CommissionSimulator } from '@/components/CommissionSimulator'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

const PRICING_COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string }> = {
  en: {
    eyebrow: 'PRICING & SIMULATOR',
    title: 'A plan that grows with your business.',
    subtitle: 'Compare all four plans and simulate your exact net payout in DZD — shipping fees are always 0% taxed.',
  },
  fr: {
    eyebrow: 'TARIFS & SIMULATEUR',
    title: 'Une offre qui évolue avec votre activité.',
    subtitle: 'Comparez les quatre formules et simulez votre revenu net en DZD — la livraison reste à 0 % de commission.',
  },
  ar: {
    eyebrow: 'الأسعار والحاسبة',
    title: 'خطة تنمو مع حجم مبيعاتك.',
    subtitle: 'قارن الباقات الأربع واحسب صافي أرباحك بالدينار — مصاريف التوصيل معفاة تماماً من العمولات.',
  },
}

export default function PricingPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('eddhamen')
  const t = PRICING_COPY[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar locale={locale} onLocaleChange={setLocale} />
      <main className="flex-1 pt-28 sm:pt-36 pb-16 site-container space-y-12">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">{t.eyebrow}</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#001A3B] mt-2 mb-3">
            {t.title}
          </h1>
          <p className="text-base text-[#475569]">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              onClick={() => setSelectedPlan(tier.id)}
              className={`cursor-pointer rounded-3xl bg-white/95 border p-6 transition-all ${
                selectedPlan === tier.id ? 'border-[#0D7377] ring-2 ring-[#0D7377]/20' : 'border-[#E2E8F0]'
              }`}
            >
              <h2 className="font-heading text-lg font-semibold text-[#001A3B]">{tier.name}</h2>
              <div className="mt-3 mb-1 font-heading text-2xl font-bold text-[#001A3B]">
                {tier.monthlyDzd === 0 ? '0 DZD' : `${tier.monthlyDzd.toLocaleString()} DZD/mo`}
              </div>
              <p className="text-xs font-semibold text-[#0D7377] mb-4">{tier.ratePercent}%</p>
              <ul className="space-y-2 text-xs text-[#475569]">
                {tier.extraFeatures[locale].map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <CommissionSimulator
          locale={locale}
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
        />
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
