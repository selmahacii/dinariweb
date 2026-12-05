'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import type { Locale, PlanId } from '@/lib/dinari-data'
import { StorefrontGalleryPreview } from '@/components/DinariVisuals'
import { CommissionSimulator } from '@/components/CommissionSimulator'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

const SELLERS_COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    benefits: Array<{ title: string; desc: string }>
    cta: string
  }
> = {
  en: {
    eyebrow: 'FOR SELLERS',
    title: 'Concrete tools to sell across 58 wilayas without DM chaos.',
    subtitle: 'Launch a storefront link in minutes, connect delivery, and calculate your exact net payout in DZD before you sell.',
    benefits: [
      { title: '0 DZD fixed cost to start', desc: 'Open on Bidaya with zero monthly subscription and pay commission only on completed item sales.' },
      { title: '0% fee on shipping', desc: 'Delivery fees go 100% to the courier — Dinari never taxes shipping.' },
      { title: '58-wilaya checkout & couriers', desc: 'Home & Stopdesk delivery fields ready for Yalidine and NoEst workflows.' },
      { title: 'Fewer fake orders & returns', desc: 'Structured checkout and Dhamen conditional protection filter out unserious DM orders.' },
    ],
    cta: 'Compare all seller plans',
  },
  fr: {
    eyebrow: 'POUR LES VENDEURS',
    title: 'Des avantages concrets pour vendre sur 58 wilayas sans gérer vos commandes en DM.',
    subtitle: 'Lancez votre lien boutique, connectez la livraison et calculez votre gain net exact en DZD.',
    benefits: [
      { title: '0 DA d’abonnement au départ', desc: 'Démarrez sur Bidaya sans frais fixes mensuels et ne payez que sur les ventes finalisées.' },
      { title: '0 % de commission sur la livraison', desc: 'Les frais de livraison reviennent intégralement au transporteur.' },
      { title: 'Checkout 58 wilayas & transporteurs', desc: 'Compatible domicile & Stopdesk avec les workflows Yalidine et NoEst.' },
      { title: 'Moins de faux retours', desc: 'Le checkout structuré et la protection conditionnelle Dhamen réduisent les commandes fantômes.' },
    ],
    cta: 'Comparer toutes les offres',
  },
  ar: {
    eyebrow: 'للتجار والعلامات',
    title: 'مزايا عملية للبيع عبر 58 ولاية دون فوضى الرسائل الخاصة.',
    subtitle: 'أطلق رابط متجرك، اربط التوصيل، واحسب صافي أرباحك بدقة بالدينار.',
    benefits: [
      { title: '0 دج اشتراك شهري للبداية', desc: 'ابدأ بباقة بداية دون تكاليف ثابتة وادفع العمولة فقط عند إتمام البيع.' },
      { title: '0% عمولة على التوصيل', desc: 'مصاريف الشحن تذهب بالكامل لشركة التوصيل دون أي اقتطاع.' },
      { title: 'دفع وشحن عبر 58 ولاية', desc: 'جاهز للتوصيل للمنزل أو المكتب مع ياليدين ونويست.' },
      { title: 'تقليل الطلبات الوهمية', desc: 'صفحة الطلب المنظمة وحماية ضامن المشروطة تقلل الإرجاع غير الجاد.' },
    ],
    cta: 'مقارنة جميع الباقات',
  },
}

export default function SellersPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('eddhamen')
  const t = SELLERS_COPY[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar locale={locale} onLocaleChange={setLocale} />
      <main className="flex-1 pt-28 sm:pt-36 pb-16 site-container space-y-16">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">{t.eyebrow}</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#001A3B] mt-2 mb-4">
            {t.title}
          </h1>
          <p className="text-base text-[#475569] mb-6">{t.subtitle}</p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#001428] text-white text-sm font-semibold"
          >
            <span>{t.cta}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.benefits.map((b) => (
            <div key={b.title} className="rounded-3xl bg-[#F7F8FA] border border-[#E2E8F0] p-6 flex items-start gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="font-heading text-base font-semibold text-[#001A3B] mb-1">{b.title}</h2>
                <p className="text-sm text-[#475569]">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <StorefrontGalleryPreview locale={locale} />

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
