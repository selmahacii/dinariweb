'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, QrCode, Send, Wallet } from 'lucide-react'
import type { Locale } from '@/lib/dinari-data'
import { HeroFloatingPhone } from '@/components/DinariVisuals'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

const WALLET_COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    cards: Array<{ title: string; desc: string }>
    cta: string
  }
> = {
  en: {
    eyebrow: 'DINARI WALLET',
    title: 'Manage personal and business money in one place.',
    subtitle: 'Separate Personal and Pro DZD balances, instant phone-to-phone transfers, and QR checkout.',
    cards: [
      { title: 'Dual Personal & Pro Accounts', desc: 'Keep personal spending distinct from merchant sales and settlement history.' },
      { title: 'Instant P2P & QR Transfers', desc: 'Send or collect DZD by phone number or QR scan in seconds.' },
      { title: '0 DZD Account Opening', desc: 'Start with zero monthly fixed fees and pay only when commercial plans apply.' },
    ],
    cta: 'Start using Dinari',
  },
  fr: {
    eyebrow: 'DINARI WALLET',
    title: 'Gérez votre argent personnel et professionnel au même endroit.',
    subtitle: 'Soldes Personnel et Pro séparés en DZD, transferts instantanés par téléphone et paiement QR.',
    cards: [
      { title: 'Double compte Perso & Pro', desc: 'Séparez clairement vos dépenses personnelles de vos encaissements marchands.' },
      { title: 'Transferts P2P & QR', desc: 'Envoyez ou encaissez en DZD par numéro de téléphone ou QR code.' },
      { title: 'Ouverture à 0 DA', desc: 'Aucun frais fixe mensuel à l’ouverture.' },
    ],
    cta: 'Démarrer avec Dinari',
  },
  ar: {
    eyebrow: 'محفظة ديناري',
    title: 'أدر أموالك الشخصية والتجارية في مكان واحد.',
    subtitle: 'فصل كامل بين الرصيد الشخصي ورصيد التاجر بالدينار، مع تحويلات فورية برقم الهاتف ورمز QR.',
    cards: [
      { title: 'حساب مزدوج شخصي وتجاري', desc: 'حافظ على وضوح مصاريفك الشخصية ومبيعاتك التجارية.' },
      { title: 'تحويلات P2P و QR فورية', desc: 'أرسل أو استقبل الدينار برقم الهاتف أو مسح رمز QR.' },
      { title: 'فتح حساب بـ 0 دج', desc: 'دون رسوم شهرية ثابتة عند البداية.' },
    ],
    cta: 'ابدأ مع ديناري',
  },
}

export default function WalletPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const t = WALLET_COPY[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar locale={locale} onLocaleChange={setLocale} />
      <main className="flex-1 pt-28 sm:pt-36 pb-16 site-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">{t.eyebrow}</span>
            <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#001A3B] mt-2 mb-4 leading-tight">
              {t.title}
            </h1>
            <p className="text-base text-[#475569] mb-8">{t.subtitle}</p>
            <div className="space-y-4 mb-8">
              {t.cards.map((c, idx) => (
                <div key={c.title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#0D7377]/10 text-[#0D7377] flex items-center justify-center flex-shrink-0">
                    {idx === 0 ? <Wallet className="w-4 h-4" /> : idx === 1 ? <Send className="w-4 h-4" /> : <QrCode className="w-4 h-4" />}
                  </div>
                  <div>
                    <h2 className="font-heading text-base font-semibold text-[#001A3B]">{c.title}</h2>
                    <p className="text-sm text-[#475569]">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#001428] text-white text-sm font-semibold"
            >
              <span>{t.cta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <HeroFloatingPhone locale={locale} />
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </div>
  )
}
