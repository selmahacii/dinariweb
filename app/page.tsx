'use client'

import React from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Wallet,
  Store,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { PRICING_TIERS, type Locale } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import { HeroDinari3DMark } from '@/components/DinariVisuals'
import { useSiteLocale } from '@/components/LocaleProvider'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

interface PillarCard {
  id: string
  layer: string
  title: string
  desc: string
  href: string
  cta: string
  icon: 'wallet' | 'market' | 'dhamen'
}

const PILLARS: Record<Locale, PillarCard[]> = {
  en: [
    {
      id: 'wallet',
      layer: 'Account layer',
      title: 'Wallet',
      desc: 'Separate personal and business DZD balances, plus P2P and QR transfers.',
      href: '/wallet',
      cta: 'Explore Wallet',
      icon: 'wallet',
    },
    {
      id: 'market',
      layer: 'Commerce layer',
      title: 'Market',
      desc: 'Launch an online storefront with checkout and 58-wilaya delivery in minutes.',
      href: '/sellers',
      cta: 'For Sellers',
      icon: 'market',
    },
    {
      id: 'dhamen',
      layer: 'Protection layer',
      title: 'Dhamen',
      desc: 'Conditional payment protection: settle only once parcel receipt is confirmed.',
      href: '/dhamen',
      cta: 'How Dhamen works',
      icon: 'dhamen',
    },
  ],
  fr: [
    {
      id: 'wallet',
      layer: 'Compte DZD',
      title: 'Wallet',
      desc: 'Séparez soldes personnel et professionnel, avec transferts P2P et QR.',
      href: '/wallet',
      cta: 'Découvrir Wallet',
      icon: 'wallet',
    },
    {
      id: 'market',
      layer: 'Boutique & Colis',
      title: 'Market',
      desc: 'Créez une vitrine en ligne avec checkout et livraison sur 58 wilayas.',
      href: '/sellers',
      cta: 'Espace Vendeurs',
      icon: 'market',
    },
    {
      id: 'dhamen',
      layer: 'Séquestre conditionnel',
      title: 'Dhamen',
      desc: 'Protection conditionnelle : règlement déclenché après confirmation du colis.',
      href: '/dhamen',
      cta: 'Fonctionnement Dhamen',
      icon: 'dhamen',
    },
  ],
  ar: [
    {
      id: 'wallet',
      layer: 'طبقة الحساب',
      title: 'المحفظة',
      desc: 'فصل بين الرصيد الشخصي والتجاري بالدينار مع تحويلات P2P و QR.',
      href: '/wallet',
      cta: 'اكتشف المحفظة',
      icon: 'wallet',
    },
    {
      id: 'market',
      layer: 'طبقة التجارة',
      title: 'المتجر',
      desc: 'أطلق متجرك الإلكتروني مع صفحة دفع وتوصيل عبر 58 ولاية.',
      href: '/sellers',
      cta: 'للتجار',
      icon: 'market',
    },
    {
      id: 'dhamen',
      layer: 'طبقة الحماية',
      title: 'ضامن',
      desc: 'حماية مشروطة للدفع: تُفعَّل التسوية بعد تأكيد استلام الطرد.',
      href: '/dhamen',
      cta: 'كيف يعمل ضامن',
      icon: 'dhamen',
    },
  ],
}

const HOME_COPY: Record<
  Locale,
  {
    exploreCta: string
    pillarsEyebrow: string
    pillarsTitle: string
    pillarsSub: string
    howEyebrow: string
    howTitle: string
    steps: Array<{ num: string; title: string; desc: string }>
    sellersEyebrow: string
    sellersTitle: string
    sellersSub: string
    sellersCta: string
    pricingEyebrow: string
    pricingTitle: string
    pricingCta: string
    securityEyebrow: string
    securityTitle: string
    securityItems: Array<{ title: string; desc: string }>
    securityStatusNote: string
    securityCta: string
    finalTitle: string
    finalSub: string
    finalPrimary: string
    finalSecondary: string
  }
> = {
  en: {
    exploreCta: 'Explore Dinari',
    pillarsEyebrow: '02 · THE DINARI ECOSYSTEM',
    pillarsTitle: 'One platform. Three connected layers.',
    pillarsSub: 'Every transaction combines a DZD account, an online checkout, and conditional delivery protection.',
    howEyebrow: '03 · HOW IT WORKS',
    howTitle: 'From checkout to delivery, simplified.',
    steps: [
      { num: '01', title: 'Order and pay.', desc: 'Protected checkout in seconds.' },
      { num: '02', title: 'Track your parcel.', desc: 'Live progress across 58 wilayas.' },
      { num: '03', title: 'Confirm and settle.', desc: 'Payout triggers upon receipt.' },
    ],
    sellersEyebrow: '04 · FOR SELLERS',
    sellersTitle: 'Sell beyond DMs.',
    sellersSub: 'Storefront, checkout, 58-wilaya delivery, and tracking in one link.',
    sellersCta: 'Explore seller tools',
    pricingEyebrow: '05 · SIMPLE PRICING',
    pricingTitle: '0% fee on delivery. Scale at your pace.',
    pricingCta: 'Open commission simulator',
    securityEyebrow: '06 · TRUST & SECURITY',
    securityTitle: 'Built for transparency and control.',
    securityItems: [
      { title: 'Traceability', desc: 'Logged references for every order and payment event.' },
      { title: 'Account separation', desc: 'Personal and business DZD balances stay distinct.' },
      { title: 'Card security', desc: 'No raw 16-digit PAN or CVV2 storage.' },
    ],
    securityStatusNote: 'Live: Wallets, storefronts, Dhamen & tracking · Pending bank activation: CIB, Edahabia & BaridiMob.',
    securityCta: 'Security & status',
    finalTitle: 'Ready to experience a better way to trade?',
    finalSub: 'Start shopping protected or launch your online storefront.',
    finalPrimary: 'Start shopping',
    finalSecondary: 'Create storefront',
  },
  fr: {
    exploreCta: 'Découvrir Dinari',
    pillarsEyebrow: '02 · L’ÉCOSYSTÈME DINARI',
    pillarsTitle: 'Une plateforme. Trois briques connectées.',
    pillarsSub: 'Chaque transaction relie un compte DZD, un parcours de commande et une protection conditionnelle jusqu’à livraison.',
    howEyebrow: '03 · COMMENT ÇA MARCHE',
    howTitle: 'De la commande à la livraison, simplement.',
    steps: [
      { num: '01', title: 'Commandez et payez.', desc: 'Paiement protégé en quelques secondes.' },
      { num: '02', title: 'Suivez votre colis.', desc: 'Suivi en direct sur 58 wilayas.' },
      { num: '03', title: 'Confirmez et réglez.', desc: 'Le règlement se déclenche à la réception.' },
    ],
    sellersEyebrow: '04 · POUR LES VENDEURS',
    sellersTitle: 'Vendez au-delà des DM.',
    sellersSub: 'Vitrine, paiement, livraison 58 wilayas et suivi en un seul lien.',
    sellersCta: 'Découvrir l’espace vendeurs',
    pricingEyebrow: '05 · TARIFS SIMPLES',
    pricingTitle: '0 % sur la livraison. Évoluez à votre rythme.',
    pricingCta: 'Simulateur de commission',
    securityEyebrow: '06 · CONFIANCE & SÉCURITÉ',
    securityTitle: 'Conçu pour la transparence et le contrôle.',
    securityItems: [
      { title: 'Traçabilité', desc: 'Références horodatées pour chaque commande et paiement.' },
      { title: 'Séparation des comptes', desc: 'Soldes personnel et marchand séparés en DZD.' },
      { title: 'Sécurité cartes', desc: 'Aucun stockage brut des 16 chiffres ou CVV2.' },
    ],
    securityStatusNote: 'Actif : Wallets, vitrines, Dhamen & suivi · En attente bancaire : CIB, Edahabia & BaridiMob.',
    securityCta: 'Sécurité & statut',
    finalTitle: 'Prêt pour une meilleure façon de commercer ?',
    finalSub: 'Achetez avec protection ou lancez votre boutique en ligne.',
    finalPrimary: 'Commencer mes achats',
    finalSecondary: 'Créer ma boutique',
  },
  ar: {
    exploreCta: 'اكتشف ديناري',
    pillarsEyebrow: '02 · منظومة ديناري',
    pillarsTitle: 'منصة واحدة. ثلاث ركائز مترابطة.',
    pillarsSub: 'كل معاملة تجمع بين حساب بالدينار، صفحة طلب، وحماية مشروطة حتى تأكيد التسليم.',
    howEyebrow: '03 · كيف تعمل المنصة',
    howTitle: 'من الطلب إلى التسليم، بكل بساطة.',
    steps: [
      { num: '01', title: 'اطلب وادفع.', desc: 'دفع محمي في ثوانٍ.' },
      { num: '02', title: 'تتبع طردك.', desc: 'متابعة مباشرة عبر 58 ولاية.' },
      { num: '03', title: 'أكّد وسوِّ.', desc: 'تتحرر المستحقات عند الاستلام.' },
    ],
    sellersEyebrow: '04 · للتجار',
    sellersTitle: 'بِع خارج فوضى الرسائل.',
    sellersSub: 'متجر، دفع، توصيل عبر 58 ولاية وتتبع في رابط واحد.',
    sellersCta: 'استكشف أدوات التجار',
    pricingEyebrow: '05 · أسعار واضحة',
    pricingTitle: '0% على التوصيل. انمُ حسب حجمك.',
    pricingCta: 'حاسبة العمولات',
    securityEyebrow: '06 · الثقة والأمان',
    securityTitle: 'مصممة للشفافية والتحكم.',
    securityItems: [
      { title: 'تتبع كامل', desc: 'مرجع موثق لكل طلب وعملية دفع.' },
      { title: 'فصل الحسابات', desc: 'فصل تام بين الرصيد الشخصي والتجاري.' },
      { title: 'أمان البطاقات', desc: 'عدم تخزين أرقام البطاقات أو رموز CVV2.' },
    ],
    securityStatusNote: 'متاح: المحافظ، المتاجر، ضامن والتتبع · قيد التفعيل البنكي: CIB، الذهبية وبريدي موب.',
    securityCta: 'الأمان والحالة',
    finalTitle: 'جاهز لتجربة تجارة أكثر أماناً؟',
    finalSub: 'ابدأ التسوق بحماية أو أطلق متجرك الإلكتروني الآن.',
    finalPrimary: 'ابدأ التسوق',
    finalSecondary: 'أنشئ متجرك',
  },
}

export default function HomePage() {
  const { locale, isRtl } = useSiteLocale()
  const t = COPY[locale]
  const flow = HOME_COPY[locale]
  const pillars = PILLARS[locale]

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20 flex flex-col gap-20 sm:gap-28 lg:gap-32">
        {/* 01 · HERO */}
        <section className="site-container py-4 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
            <div className="lg:col-span-8 text-start">
              <div className="flex items-center justify-between gap-3 sm:gap-5 mb-5">
                <h1 className="font-heading text-[1.75rem] sm:text-5xl xl:text-[3.35rem] font-semibold text-[#001A3B] leading-[1.15] tracking-tight text-balance">
                  {t.hero.titlePrefix}
                  <span className="inline-block px-3 py-0.5 rounded-xl bg-[#FCCB1A]/25 border border-[#0D7377] text-[#001A3B] font-bold mt-1 sm:mt-0">
                    {t.hero.titleHighlight}
                  </span>
                </h1>
                <div className="flex-shrink-0 lg:hidden">
                  <HeroDinari3DMark compact />
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mb-10 sm:mb-12">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-start gap-3.5">
                <a
                  href="#pillars"
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#001428] text-white font-semibold text-sm sm:text-base hover:bg-[#001A3B] transition-all shadow-[0_14px_30px_rgba(0,20,40,0.16)] inline-flex items-center justify-center gap-2"
                >
                  <span>{flow.exploreCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>
                <Link
                  href="/sellers"
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-white/90 border border-[#E2E8F0] text-[#001A3B] font-semibold text-sm sm:text-base hover:border-[#0D7377] transition-colors inline-flex items-center justify-center"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-4 items-center justify-center">
              <HeroDinari3DMark />
            </div>
          </div>
        </section>

        {/* 02 · THE DINARI ECOSYSTEM (THREE PILLARS) */}
        <section id="pillars" className="site-container pt-4 sm:pt-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">
              {flow.pillarsEyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#001A3B] mt-2 mb-2">
              {flow.pillarsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">{flow.pillarsSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {pillars.map((p) => (
              <Link
                key={p.id}
                href={p.href}
                className="group rounded-2xl sm:rounded-[2rem] bg-[#F7F8FA] hover:bg-white border border-[#E2E8F0]/80 p-5 sm:p-8 hover:border-[#001428]/20 hover:-translate-y-1 transition-all shadow-[0_8px_24px_rgba(0,20,40,0.03)] hover:shadow-[0_20px_40px_rgba(0,20,40,0.08)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 sm:mb-5">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#0D7377]/10 text-[#0D7377] flex items-center justify-center flex-shrink-0">
                      {p.icon === 'wallet' && <Wallet className="w-5 h-5" />}
                      {p.icon === 'market' && <Store className="w-5 h-5" />}
                      {p.icon === 'dhamen' && <ShieldCheck className="w-5 h-5" />}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {p.layer}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#001A3B] mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#475569] mb-4">{p.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D7377] group-hover:underline">
                  <span>{p.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 03 · HOW IT WORKS */}
        <section id="how-it-works" className="site-container">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">
              {flow.howEyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#001A3B] mt-2">
              {flow.howTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {flow.steps.map((s, idx) => (
              <div key={s.num} className="border-t-2 border-[#E2E8F0] pt-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D7377]/10 text-[#0D7377] flex items-center justify-center">
                    {idx === 0 ? (
                      <ShoppingBag className="w-5 h-5" />
                    ) : idx === 1 ? (
                      <Truck className="w-5 h-5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5" />
                    )}
                  </div>
                  <span className="font-mono text-xs font-bold text-[#0D7377]">{s.num}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-[#001A3B] mb-1">
                  {s.title}
                </h3>
                <p className="text-sm text-[#475569]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 · FOR SELLERS */}
        <section id="sellers-preview" className="site-container">
          <div className="rounded-[2rem] dinari-pastel-panel border border-[#0D7377]/20 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">
                {flow.sellersEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#001A3B] mt-2 mb-2">
                {flow.sellersTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">{flow.sellersSub}</p>
            </div>
            <Link
              href="/sellers"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#001428] text-white text-sm font-semibold hover:bg-[#001A3B] transition-colors flex-shrink-0"
            >
              <span>{flow.sellersCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </section>

        {/* 05 · SIMPLE PRICING */}
        <section id="pricing-preview" className="site-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">
                {flow.pricingEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#001A3B] mt-2">
                {flow.pricingTitle}
              </h2>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D7377] hover:underline"
            >
              <span>{flow.pricingCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="rounded-[1.75rem] bg-[#F7F8FA] hover:bg-white border border-[#E2E8F0]/80 p-7 flex flex-col justify-between hover:shadow-[0_16px_36px_rgba(0,20,40,0.06)] transition-all"
              >
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#001A3B]">
                    {tier.name}
                  </h3>
                  <div className="mt-3 mb-1 font-heading text-2xl font-bold text-[#001A3B]">
                    {tier.monthlyDzd === 0 ? '0 DZD' : `${tier.monthlyDzd.toLocaleString()} DZD/mo`}
                  </div>
                  <p className="text-xs font-semibold text-[#0D7377]">
                    {tier.ratePercent}% {locale === 'fr' ? 'commission' : locale === 'ar' ? 'عمولة' : 'commission'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06 · TRUST & SECURITY */}
        <section id="security-preview" className="site-container">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">
              {flow.securityEyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#001A3B] mt-2">
              {flow.securityTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {flow.securityItems.map((item) => (
              <div key={item.title} className="border-s-2 border-[#0D7377]/40 ps-4 py-1">
                <h3 className="font-heading text-base font-semibold text-[#001A3B] mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white/85 border border-[#E2E8F0] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs text-[#475569]">
              <Clock className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-0.5" />
              <span>{flow.securityStatusNote}</span>
            </div>
            <Link
              href="/security"
              className="text-xs font-semibold text-[#0D7377] hover:underline flex-shrink-0 inline-flex items-center gap-1"
            >
              <span>{flow.securityCta}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </section>

        {/* 07 · FINAL CTA */}
        <section className="site-container">
          <div className="relative overflow-hidden rounded-[2rem] bg-dinari-showcase text-white p-8 sm:p-14 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-heading font-extrabold text-[6.5rem] sm:text-[11rem] lg:text-[14rem] tracking-tighter text-white/[0.04] leading-none"
            >
              DINARI
            </div>
            <div className="relative z-10">
              <h2 className="font-heading text-2xl sm:text-4xl font-semibold mb-3">
                {flow.finalTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mb-7">{flow.finalSub}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  href="/dhamen"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#FCCB1A] text-[#001428] font-bold text-sm hover:brightness-95 transition-all"
                >
                  {flow.finalPrimary}
                </Link>
                <Link
                  href="/sellers"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/15 transition-colors"
                >
                  {flow.finalSecondary}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
