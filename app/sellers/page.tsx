'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Locale } from '@/lib/dinari-data'
import { StorefrontGalleryPreview } from '@/components/DinariVisuals'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

const SELLERS_COPY: Record<
  Locale,
  { eyebrow: string; title: string; subtitle: string; cta: string }
> = {
  en: {
    eyebrow: 'FOR SELLERS',
    title: 'Your storefront, checkout, 58-wilaya delivery and order tracking in one place.',
    subtitle: 'Launch with four ready-made storefront themes, connect Yalidine or NoEst, and stop losing orders in DMs.',
    cta: 'View pricing & commission calculator',
  },
  fr: {
    eyebrow: 'POUR LES VENDEURS',
    title: 'Votre vitrine, paiement, livraison 58 wilayas et suivi au même endroit.',
    subtitle: 'Lancez votre boutique avec 4 thèmes prêts à l’emploi, compatibilité Yalidine & NoEst et zéro gestion manuelle en DM.',
    cta: 'Voir les tarifs & simulateur',
  },
  ar: {
    eyebrow: 'للتجار والعلامات',
    title: 'متجرك، الدفع، التوصيل عبر 58 ولاية وتتبع الطلبات في مكان واحد.',
    subtitle: 'أطلق متجرك بأربعة قوالب جاهزة مع ربط ياليدين ونويست وتخلص من فوضى الرسائل الخاصة.',
    cta: 'عرض الأسعار وحاسبة العمولات',
  },
}

export default function SellersPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const t = SELLERS_COPY[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar locale={locale} onLocaleChange={setLocale} />
      <main className="flex-1 pt-28 sm:pt-36 pb-16 site-container space-y-10">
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
        <StorefrontGalleryPreview locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
