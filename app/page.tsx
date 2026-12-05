'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Wallet,
  Store,
  Lock,
} from 'lucide-react'
import { PRICING_TIERS, type Locale } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import {
  HeroDinari3DMark,
  HeroGoldUnderlineSvg,
  StorefrontGalleryPreview,
} from '@/components/DinariVisuals'
import { ContactFormSection } from '@/components/ContactAndTrack'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'

const PILLARS: Record<
  Locale,
  Array<{ id: string; title: string; desc: string; href: string; cta: string; icon: 'wallet' | 'market' | 'dhamen' }>
> = {
  en: [
    {
      id: 'wallet',
      title: 'Wallet',
      desc: 'Manage personal and business money.',
      href: '/wallet',
      cta: 'Explore Wallet',
      icon: 'wallet',
    },
    {
      id: 'market',
      title: 'Market',
      desc: 'Create and manage your online store.',
      href: '/sellers',
      cta: 'For Sellers',
      icon: 'market',
    },
    {
      id: 'dhamen',
      title: 'Dhamen',
      desc: 'Conditional payment protection.',
      href: '/dhamen',
      cta: 'How Dhamen works',
      icon: 'dhamen',
    },
  ],
  fr: [
    {
      id: 'wallet',
      title: 'Wallet',
      desc: 'Gérez votre argent personnel et professionnel.',
      href: '/wallet',
      cta: 'Découvrir Wallet',
      icon: 'wallet',
    },
    {
      id: 'market',
      title: 'Market',
      desc: 'Créez et gérez votre boutique en ligne.',
      href: '/sellers',
      cta: 'Espace Vendeurs',
      icon: 'market',
    },
    {
      id: 'dhamen',
      title: 'Dhamen',
      desc: 'Protection conditionnelle des paiements.',
      href: '/dhamen',
      cta: 'Fonctionnement Dhamen',
      icon: 'dhamen',
    },
  ],
  ar: [
    {
      id: 'wallet',
      title: 'المحفظة',
      desc: 'أدر أموالك الشخصية والتجارية بوضوح.',
      href: '/wallet',
      cta: 'اكتشف المحفظة',
      icon: 'wallet',
    },
    {
      id: 'market',
      title: 'المتجر',
      desc: 'أنشئ وأدر متجرك الإلكتروني بسهولة.',
      href: '/sellers',
      cta: 'للتجار',
      icon: 'market',
    },
    {
      id: 'dhamen',
      title: 'ضامن',
      desc: 'حماية مشروطة لعمليات الدفع.',
      href: '/dhamen',
      cta: 'كيف يعمل ضامن',
      icon: 'dhamen',
    },
  ],
}

const HOME_FLOW: Record<
  Locale,
  {
    eyebrow: string
    title: string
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
    eyebrow: '03 · HOW IT WORKS',
    title: 'One simple process. From purchase to delivery.',
    steps: [
      { num: '01', title: 'Order and pay.', desc: 'Place your order via storefront or checkout link with conditional payment protection.' },
      { num: '02', title: 'Track your parcel.', desc: 'Follow shipment progress across 58 wilayas using your order reference.' },
      { num: '03', title: 'Confirm receipt and settle.', desc: 'Delivery confirmation triggers the applicable settlement or dispute workflow.' },
    ],
    sellersEyebrow: '04 · FOR SELLERS',
    sellersTitle: 'Your business deserves more than DMs.',
    sellersSub: 'Your storefront, checkout, delivery and order tracking in one place.',
    sellersCta: 'Explore seller tools',
    pricingEyebrow: '05 · SIMPLE PRICING',
    pricingTitle: 'A plan that grows with your business.',
    pricingCta: 'Open commission simulator & full pricing',
    securityEyebrow: '06 · TRUST & SECURITY',
    securityTitle: 'Designed around transparency and control.',
    securityItems: [
      { title: 'Transaction traceability', desc: 'Every order, payment event, and status transition is logged with clear references.' },
      { title: 'Account separation', desc: 'Personal and business DZD balances remain cleanly separated in one interface.' },
      { title: 'Payment security', desc: 'Card-rail integrations never store raw 16-digit PANs or CVV2 codes.' },
    ],
    securityStatusNote: 'Live today: Wallets, storefronts, Dhamen workflow & 58-wilaya tracking. Awaiting partner bank activation: CIB, Edahabia & BaridiMob.',
    securityCta: 'Read security & regulatory status',
    finalTitle: 'Ready to experience a better way to trade?',
    finalSub: 'Start shopping or create your storefront.',
    finalPrimary: 'Start shopping',
    finalSecondary: 'Create storefront',
  },
  fr: {
    eyebrow: '03 · COMMENT ÇA MARCHE',
    title: 'Un processus simple. De l’achat à la livraison.',
    steps: [
      { num: '01', title: 'Commandez et payez.', desc: 'Passez commande via une vitrine avec protection conditionnelle du paiement.' },
      { num: '02', title: 'Suivez votre colis.', desc: 'Consultez l’avancement de l’expédition sur 58 wilayas avec votre référence.' },
      { num: '03', title: 'Confirmez et déclenchez le règlement.', desc: 'La confirmation de réception déclenche le règlement applicable ou l’arbitrage.' },
    ],
    sellersEyebrow: '04 · POUR LES VENDEURS',
    sellersTitle: 'Votre activité mérite mieux que les DM.',
    sellersSub: 'Votre vitrine, paiement, livraison et suivi de commandes au même endroit.',
    sellersCta: 'Découvrir l’espace vendeurs',
    pricingEyebrow: '05 · TARIFS SIMPLES',
    pricingTitle: 'Une offre qui évolue avec votre activité.',
    pricingCta: 'Ouvrir le simulateur de commission',
    securityEyebrow: '06 · CONFIANCE & SÉCURITÉ',
    securityTitle: 'Conçu autour de la transparence et du contrôle.',
    securityItems: [
      { title: 'Traçabilité financière', desc: 'Chaque commande et transition de statut est horodatée et vérifiable.' },
      { title: 'Séparation des comptes', desc: 'Soldes personnels et marchands séparés dans une même interface.' },
      { title: 'Sécurité des paiements', desc: 'Aucun stockage en clair des numéros de carte à 16 chiffres ou CVV2.' },
    ],
    securityStatusNote: 'Actif aujourd’hui : Wallets, vitrines, parcours Dhamen & suivi 58 wilayas. En cours d’activation partenaire : CIB, Edahabia & BaridiMob.',
    securityCta: 'Voir le statut sécurité & conformité',
    finalTitle: 'Prêt pour une meilleure façon de commercer ?',
    finalSub: 'Commencez vos achats ou créez votre boutique.',
    finalPrimary: 'Commencer mes achats',
    finalSecondary: 'Créer ma boutique',
  },
  ar: {
    eyebrow: '03 · كيف تعمل المنصة',
    title: 'مسار واحد بسيط. من الطلب إلى التسليم.',
    steps: [
      { num: '01', title: 'اطلب وادفع.', desc: 'أكمل طلبك عبر واجهة المتجر مع حماية مشروطة للدفع.' },
      { num: '02', title: 'تتبع طردك.', desc: 'راقب مسار الشحنة عبر 58 ولاية برقم الطلب.' },
      { num: '03', title: 'أكّد الاستلام.', desc: 'تأكيد الاستلام يفعّل التسوية المالية المطبقة أو مسار النزاع.' },
    ],
    sellersEyebrow: '04 · للتجار',
    sellersTitle: 'مشروعك يستحق أكثر من الرسائل الخاصة.',
    sellersSub: 'متجرك، الدفع، التوصيل وتتبع الطلبات في مكان واحد.',
    sellersCta: 'استكشف أدوات التجار',
    pricingEyebrow: '05 · أسعار واضحة',
    pricingTitle: 'خطة تنمو مع حجم مبيعاتك.',
    pricingCta: 'افتح حاسبة العمولات والأسعار',
    securityEyebrow: '06 · الثقة والأمان',
    securityTitle: 'مصممة حول الشفافية والتحكم.',
    securityItems: [
      { title: 'تتبع المعاملات', desc: 'تسجيل دقيق لكل طلب وحالة دفع بمرجع واضح.' },
      { title: 'فصل الحسابات', desc: 'فصل تام بين الرصيد الشخصي ورصيد التاجر.' },
      { title: 'أمان الدفع', desc: 'عدم تخزين أرقام البطاقات البنكية أو رموز CVV2.' },
    ],
    securityStatusNote: 'متاح اليوم: المحافظ، المتاجر، مسار ضامن والتتبع. بانتظار التفعيل البنكي للشركاء: CIB، الذهبية وبريدي موب.',
    securityCta: 'تفاصيل الأمان والحالة التنظيمية',
    finalTitle: 'جاهز لتجربة تجارة أكثر أماناً؟',
    finalSub: 'ابدأ التسوق أو أنشئ متجرك الإلكتروني الآن.',
    finalPrimary: 'ابدأ التسوق',
    finalSecondary: 'أنشئ متجرك',
  },
}

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>('en')
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)

  const t = COPY[locale]
  const flow = HOME_FLOW[locale]
  const pillars = PILLARS[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar locale={locale} onLocaleChange={setLocale} />

      <main className="flex-1 pt-28 sm:pt-36 pb-16 space-y-24 sm:space-y-32">
        {/* 01 · HERO */}
        <section className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-7 text-center lg:text-start">
              <h1 className="font-heading text-[2.15rem] sm:text-5xl xl:text-[3.35rem] font-semibold text-[#001A3B] leading-[1.1] tracking-tight text-balance mb-5">
                {t.hero.titlePrefix}
                <span className="relative inline-block text-[#0D7377] mt-1 sm:mt-0">
                  <span>{t.hero.titleHighlight}</span>
                  <HeroGoldUnderlineSvg />
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-7">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#pillars"
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#001428] text-white font-semibold text-sm sm:text-base hover:bg-[#001A3B] transition-all shadow-[0_14px_30px_rgba(0,20,40,0.16)] inline-flex items-center justify-center gap-2"
                >
                  <span>{locale === 'fr' ? 'Découvrir Dinari' : locale === 'ar' ? 'اكتشف ديناري' : 'Explore Dinari'}</span>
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

            <div className="lg:col-span-5 flex items-center justify-center">
              <HeroDinari3DMark />
            </div>
          </div>
        </section>

        {/* 02 · THREE PILLARS */}
        <section id="pillars" className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {pillars.map((p) => (
              <Link
                key={p.id}
                href={p.href}
                className="group rounded-[2rem] bg-[#F7F8FA] hover:bg-white border border-[#E2E8F0]/80 p-8 hover:border-[#001428]/20 hover:-translate-y-1 transition-all shadow-[0_8px_24px_rgba(0,20,40,0.03)] hover:shadow-[0_20px_40px_rgba(0,20,40,0.08)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#0D7377]/10 text-[#0D7377] flex items-center justify-center mb-5">
                    {p.icon === 'wallet' && <Wallet className="w-5 h-5" />}
                    {p.icon === 'market' && <Store className="w-5 h-5" />}
                    {p.icon === 'dhamen' && <ShieldCheck className="w-5 h-5" />}
                  </div>
                  <h2 className="font-heading text-xl font-semibold text-[#001A3B] mb-2">
                    {p.title}
                  </h2>
                  <p className="text-sm text-[#475569] mb-5">{p.desc}</p>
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
              {flow.eyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-[#001A3B] mt-2">
              {flow.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {flow.steps.map((s) => (
              <div key={s.num} className="border-t-2 border-[#E2E8F0] pt-5">
                <span className="font-mono text-xs font-bold text-[#0D7377]">{s.num}</span>
                <h3 className="font-heading text-lg font-semibold text-[#001A3B] mt-2 mb-1.5">
                  {s.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 · FOR SELLERS */}
        <section id="sellers-preview" className="site-container">
          <div className="rounded-[2rem] dinari-pastel-panel border border-[#0D7377]/20 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">
                {flow.sellersEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#001A3B] mt-2 mb-3">
                {flow.sellersTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] mb-6">{flow.sellersSub}</p>
              <Link
                href="/sellers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#001428] text-white text-sm font-semibold hover:bg-[#001A3B] transition-colors"
              >
                <span>{flow.sellersCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <StorefrontGalleryPreview locale={locale} compact />
            </div>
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
                  <p className="text-xs font-semibold text-[#0D7377] mb-4">
                    {tier.ratePercent}% {locale === 'fr' ? 'commission' : locale === 'ar' ? 'عمولة' : 'commission'}
                  </p>
                  <ul className="space-y-2 text-xs text-[#475569]">
                    {tier.extraFeatures[locale].slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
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
          <div className="rounded-[2rem] bg-dinari-showcase text-white p-8 sm:p-12 text-center">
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
        </section>

        {/* FAQ */}
        <section id="faq" className="site-container max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#001A3B] text-center mb-6">
            {t.faqSection.title}
          </h2>
          <div className="space-y-3">
            {t.faqSection.items.slice(0, 4).map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white/90 border border-[#E2E8F0] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-start flex items-center justify-between gap-4 font-heading text-sm sm:text-base font-semibold text-[#001A3B]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748B] flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* CONTACT */}
        <ContactFormSection locale={locale} />
      </main>

      <SiteFooter locale={locale} />
    </div>
  )
}
