'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react'
import type { Locale } from '@/lib/dinari-data'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

const DHAMEN_COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    rules: Array<{ title: string; desc: string }>
    cta: string
  }
> = {
  en: {
    eyebrow: 'DHAMEN CONDITIONAL PROTECTION',
    title: 'Clear conditions for locking, disputing, and releasing orders.',
    subtitle: 'Dhamen orchestrates conditional payment protection between buyer and seller rather than relying on blind upfront transfers.',
    rules: [
      { title: '1. Conditional Lock at Order', desc: 'When an order is placed under Dhamen, payment is conditionally locked and linked to the parcel tracking reference.' },
      { title: '2. Delivery & Inspection Window', desc: 'Once the courier delivers the parcel across any of the 58 wilayas, the buyer confirms receipt or opens a documented dispute within the allowed window.' },
      { title: '3. Settlement or Dispute Resolution', desc: 'Upon buyer confirmation (or applicable timeout without dispute), settlement is triggered to the merchant. Shipping fees are never charged commission.' },
    ],
    cta: 'Track an active order',
  },
  fr: {
    eyebrow: 'PROTECTION CONDITIONNELLE DHAMEN',
    title: 'Des conditions claires de blocage, de contestation et de libération.',
    subtitle: 'Dhamen orchestre une protection conditionnelle entre acheteur et vendeur sans virement à l’aveugle.',
    rules: [
      { title: '1. Blocage conditionnel à la commande', desc: 'À la commande, le paiement est conditionnellement bloqué et rattaché à la référence du colis.' },
      { title: '2. Livraison & fenêtre de vérification', desc: 'À la livraison sur l’une des 58 wilayas, l’acheteur confirme la réception ou ouvre une contestation documentée.' },
      { title: '3. Règlement ou arbitrage', desc: 'La confirmation déclenche le règlement applicable vers le vendeur. La livraison reste à 0 % de commission.' },
    ],
    cta: 'Suivre une commande',
  },
  ar: {
    eyebrow: 'حماية ضامن المشروطة',
    title: 'شروط واضحة لحجز الدفع، الاعتراض، وتحرير المستحقات.',
    subtitle: 'ينظم نظام ضامن حماية مشروطة بين المشتري والتاجر دون تحويلات عشوائية مسبقة.',
    rules: [
      { title: '1. حجز مشروط عند الطلب', desc: 'عند تأكيد الطلب، يُربط المبلغ شرطياً بمرجع تتبع الطرد.' },
      { title: '2. الاستلام ونافذة المعاينة', desc: 'عند وصول الطرد عبر إحدى الـ 58 ولاية، يؤكد المشتري الاستلام أو يفتح اعتراضاً موثقاً.' },
      { title: '3. التسوية أو فض النزاع', desc: 'بتأكيد الاستلام تنطلق التسوية المالية للتاجر، وتبقى مصاريف التوصيل دون أي عمولة.' },
    ],
    cta: 'تتبع طلباً حالياً',
  },
}

export default function DhamenPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const t = DHAMEN_COPY[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar locale={locale} onLocaleChange={setLocale} />
      <main className="flex-1 pt-28 sm:pt-36 pb-16 site-container max-w-4xl space-y-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">{t.eyebrow}</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#001A3B] mt-2 mb-4">
            {t.title}
          </h1>
          <p className="text-base text-[#475569]">{t.subtitle}</p>
        </div>

        <div className="space-y-4">
          {t.rules.map((r, i) => (
            <div key={r.title} className="rounded-2xl bg-white/90 border border-[#E2E8F0] p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#0D7377]/10 text-[#0D7377] flex items-center justify-center flex-shrink-0">
                {i === 0 ? <ShieldCheck className="w-5 h-5" /> : i === 1 ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#001A3B] mb-1">{r.title}</h2>
                <p className="text-sm text-[#475569] leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/track"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#001428] text-white text-sm font-semibold"
        >
          <span>{t.cta}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
