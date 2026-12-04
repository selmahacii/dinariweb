'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  Download,
  Globe,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Check,
  Clock,
  Hourglass,
  Cookie,
  ArrowRight,
  ArrowDown,
  Info,
} from 'lucide-react'
import { PRICING_TIERS, type Locale, type PlanId } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import {
  HeroFloatingPhone,
  StepMiniVisual,
  StorefrontGalleryPreview,
  SecurityShieldSvg,
  QrCodeSvg,
  HeroGoldUnderlineSvg,
  OutlyDarkComparisonPanel,
} from '@/components/DinariVisuals'
import { CommissionSimulator } from '@/components/CommissionSimulator'
import {
  QuickTrackSection,
  ContactFormSection,
} from '@/components/ContactAndTrack'

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_DINARI_API_URL || 'https://api.dinari.dz'
).replace(/\/$/, '')
const APK_DOWNLOAD_URL =
  process.env.NEXT_PUBLIC_DINARI_APK_URL ||
  `${API_BASE_URL}/downloads/dinari-app.apk`
const WEB_APP_URL =
  process.env.NEXT_PUBLIC_DINARI_WEB_URL || 'https://app.dinari.dz'

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>('en')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [showcaseTab, setShowcaseTab] = useState<'flow' | 'mobile' | 'themes'>('flow')
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('eddhamen')
  const [expandedPlanIds, setExpandedPlanIds] = useState<Record<string, boolean>>({})
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)
  const [cookieConsent, setCookieConsent] = useState<'pending' | 'accepted' | 'refused'>('accepted')
  const [legalModal, setLegalModal] = useState<null | 'legal' | 'privacy'>(null)

  const t = COPY[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('dinari_cookie_consent')
      if (saved === 'accepted' || saved === 'refused') {
        setCookieConsent(saved)
      } else {
        setCookieConsent('pending')
      }
    } catch {
      setCookieConsent('pending')
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        setLegalModal(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleCookieChoice = (choice: 'accepted' | 'refused') => {
    setCookieConsent(choice)
    try {
      window.localStorage.setItem('dinari_cookie_consent', choice)
    } catch {
      // Ignore storage restriction
    }
  }

  const handleStepKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveStep(isRtl ? (idx + 3) % 4 : (idx + 1) % 4)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveStep(isRtl ? (idx + 1) % 4 : (idx + 3) % 4)
    }
  }

  const currencyUnit = locale === 'en' ? 'DZD' : locale === 'ar' ? 'دج' : 'DA'
  const numFormatLocale = locale === 'fr' ? 'fr-FR' : 'en-US'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Dinari',
        url: 'https://www.dinari.dz',
        logo: 'https://www.dinari.dz/images/dinari-logo.png',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dely Ibrahim, Algiers',
          addressCountry: 'DZ',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'contact@dinari.dz',
          telephone: '+213-794-46-14-81',
          contactType: 'customer support',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: t.faqSection.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  }

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen dinari-outly-mesh text-[#0F172A] flex flex-col font-sans selection:bg-[#FCCB1A] selection:text-[#001428]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ===================================================================
          OUTLY FLOATING PILL NAVBAR (Centered Frosted Capsule)
      ==================================================================== */}
      <header className="fixed top-3.5 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto h-14 sm:h-[60px] rounded-full bg-white/90 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_14px_38px_rgba(0,20,40,0.08)] px-4 sm:px-5 flex items-center justify-between gap-3 pointer-events-auto">
          {/* Left: Dinari Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full shrink-0 whitespace-nowrap"
            aria-label="Dinari"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0">
              <Image
                src="/images/dinari-logo.png"
                alt="Dinari Logo"
                fill
                sizes="32px"
                className="object-contain"
                priority
              />
            </div>
            <span className="font-heading text-lg sm:text-xl font-semibold text-[#001A3B]">
              Dinari
            </span>
          </Link>

          {/* Center: 4 Ultra-Clean Links */}
          <nav
            className="hidden lg:flex items-center gap-7 whitespace-nowrap"
            aria-label={t.nav.ariaLabel}
          >
            <a
              href="#method"
              className="text-sm font-medium text-[#475569] hover:text-[#001A3B] transition-colors"
            >
              {t.nav.method}
            </a>
            <a
              href="#workflow"
              className="text-sm font-medium text-[#475569] hover:text-[#001A3B] transition-colors"
            >
              {t.nav.workflow}
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-[#475569] hover:text-[#001A3B] transition-colors"
            >
              {t.nav.pricing}
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-[#475569] hover:text-[#001A3B] transition-colors"
            >
              {t.nav.faq}
            </a>
          </nav>

          {/* Right: Track Link + EN | FR | عربي Pill + Teal Get Started Pill + Mobile Burger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/track"
              className="hidden md:inline-block text-xs font-medium text-[#475569] hover:text-[#0D7377] transition-colors whitespace-nowrap"
            >
              {t.nav.track}
            </Link>

            <div
              dir="ltr"
              className="hidden sm:inline-flex items-center p-0.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] font-semibold"
              role="group"
              aria-label="Language switcher"
            >
              {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={locale === code}
                  onClick={() => setLocale(code)}
                  className={`px-2 py-1 rounded-full ${
                    locale === code
                      ? 'bg-[#FCCB1A] text-[#001428]'
                      : 'bg-transparent text-[#475569] hover:text-[#001A3B]'
                  }`}
                >
                  {code === 'ar' ? 'عربي' : code.toUpperCase()}
                </button>
              ))}
            </div>

            <a
              href="#download"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#0D7377] text-white font-semibold text-xs sm:text-sm whitespace-nowrap hover:bg-[#0A595C] transition-colors shadow-sm"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#001A3B]"
              aria-label={t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-200 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />
        <aside
          className={`absolute top-0 bottom-0 right-0 w-[84%] max-w-xs bg-white text-[#001A3B] p-6 flex flex-col justify-between shadow-2xl border-l border-[#E2E8F0] transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          role="dialog"
          aria-modal="true"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
              <span className="font-heading text-lg font-semibold text-[#001A3B]">
                Dinari
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#001A3B]"
                aria-label={t.nav.closeMenu}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1">
              {[
                { href: '#method', label: t.nav.method },
                { href: '#workflow', label: t.nav.workflow },
                { href: '#pricing', label: t.nav.pricing },
                { href: '#faq', label: t.nav.faq },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#001A3B] hover:bg-[#F4F9FF] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/track"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0D7377] hover:bg-[#F4F9FF] transition-colors"
              >
                {t.nav.track}
              </Link>
            </nav>
          </div>

          <div className="space-y-4 pt-5 border-t border-[#E2E8F0]">
            <div dir="ltr" className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-[#F1F5F9]">
              {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`py-2 rounded-full text-xs font-semibold ${
                    locale === code
                      ? 'bg-[#FCCB1A] text-[#001428]'
                      : 'text-[#475569]'
                  }`}
                >
                  {code === 'ar' ? 'عربي' : code.toUpperCase()}
                </button>
              ))}
            </div>
            <a
              href="#download"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-full bg-[#0D7377] text-white font-semibold text-sm text-center block"
            >
              {t.nav.cta}
            </a>
          </div>
        </aside>
      </div>

      {/* ===================================================================
          MAIN FLOW (Outly Generous Airy Spacing: space-y-16 sm:space-y-24)
      ==================================================================== */}
      <main className="flex-1 pt-28 sm:pt-36 pb-16 space-y-16 sm:space-y-24">
        {/* =================================================================
            SECTION 1 — OUTLY CENTERED EDITORIAL HERO + 4-COLUMN STRIP
        ================================================================== */}
        <section className="site-container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#E2E8F0] shadow-2xs text-xs font-medium text-[#001A3B] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#0D7377]" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="font-heading text-[2.25rem] sm:text-5xl xl:text-[3.35rem] font-semibold text-[#001A3B] leading-[1.1] tracking-tight text-balance mb-6">
              {t.hero.titlePrefix}
              <span className="relative inline-block text-[#0D7377] mt-1 sm:mt-0">
                <span>{t.hero.titleHighlight}</span>
                <HeroGoldUnderlineSvg />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto mb-8">
              {t.hero.subtitle}
            </p>

            {/* Dual Outly Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-4">
              <a
                href="#download"
                className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-full bg-[#001428] text-white font-semibold text-sm sm:text-base hover:bg-[#001A3B] transition-all shadow-[0_14px_30px_rgba(0,20,40,0.16)] inline-flex items-center justify-center gap-2"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </a>
              <a
                href="#workflow"
                className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-full bg-white/90 border border-[#E2E8F0] text-[#001A3B] font-semibold text-sm sm:text-base hover:border-[#0D7377] transition-colors inline-flex items-center justify-center"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <p className="text-xs text-[#64748B]">{t.hero.microNote}</p>
          </div>

          {/* Section 1B — Clean 4-Column Divided Factual Strip */}
          <div className="max-w-5xl mx-auto mt-10 rounded-2xl bg-white/90 border border-[#E2E8F0] shadow-[0_10px_32px_rgba(0,20,40,0.04)] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x lg:divide-[#E2E8F0]">
            {t.hero.metrics.map((m) => (
              <div key={m.value + m.label} className="p-5 sm:p-6 text-center">
                <div
                  className={`font-heading text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight ${
                    m.highlight ? 'text-[#059669]' : 'text-[#001A3B]'
                  }`}
                >
                  {m.value}
                </div>
                <p className="text-xs text-[#475569] mt-1 leading-snug">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Minimal Factual Capability Pills Row */}
          <div className="max-w-4xl mx-auto mt-6 flex flex-wrap items-center justify-center gap-2">
            {t.hero.capabilityPills.map((pill) => (
              <span
                key={pill}
                className="px-3.5 py-1 rounded-full bg-white/75 border border-[#E2E8F0] text-xs font-medium text-[#475569]"
              >
                {pill}
              </span>
            ))}
          </div>
        </section>

        {/* =================================================================
            SECTION 2 — DARK CONTRAST ANCHOR CARD (Outly Section 3 Pattern)
        ================================================================== */}
        <section className="site-container">
          <div className="rounded-[2rem] bg-dinari-showcase text-white p-7 sm:p-11 lg:p-12 border border-white/10 shadow-[0_24px_60px_rgba(0,20,40,0.18)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#FCCB1A] mb-3">
                  {t.darkComparison.eyebrow}
                </span>
                <h2 className="font-heading text-2xl sm:text-4xl font-semibold leading-[1.18] mb-4">
                  <span className="text-white/55 block">{t.darkComparison.titleMuted}</span>
                  <span className="text-white">{t.darkComparison.titleBright}</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                  {t.darkComparison.desc}
                </p>
                <Link
                  href="/track"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FCCB1A] hover:underline"
                >
                  <span>{t.darkComparison.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <OutlyDarkComparisonPanel locale={locale} />
                <p className="text-[11px] text-slate-400 mt-3">{t.darkComparison.footnote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 3 — SIX-CARD NUMBERED TRUST METHOD GRID (01 - 06)
        ================================================================== */}
        <section id="method" className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0D7377] mb-2">
              {t.methodSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-[2.5rem] font-semibold text-[#001A3B] leading-[1.18] mb-3">
              {t.methodSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t.methodSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.methodSection.cards.map((card) => (
              <div
                key={card.num}
                className="rounded-3xl bg-white/85 border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between hover:border-[#0D7377]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-xs font-semibold text-[#64748B]">
                      {card.num}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#0D7377]/10 text-[#0D7377] text-[11px] font-semibold">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#001A3B] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mb-5">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] text-xs text-[#475569] leading-relaxed">
                  <span className="font-semibold text-[#0D7377]">
                    {t.methodSection.inDinariLabel}{' '}
                  </span>
                  <span>{card.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================
            SECTION 4 — INTERACTIVE WORKFLOW + MACOS WINDOW SHOWCASE
        ================================================================== */}
        <section id="workflow" className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0D7377] mb-2">
              {t.stepsSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-[2.5rem] font-semibold text-[#001A3B] leading-[1.18] mb-3">
              {t.stepsSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t.stepsSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Outly Clickable Numbered Steps */}
            <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label={t.stepsSection.title}>
              {t.stepsSection.steps.map((step, idx) => {
                const isActive = activeStep === idx && showcaseTab === 'flow'
                return (
                  <button
                    key={step.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setShowcaseTab('flow')
                      setActiveStep(idx)
                    }}
                    onKeyDown={(e) => handleStepKeyDown(e, idx)}
                    className={`w-full text-start p-4 sm:p-5 rounded-2xl transition-all border ${
                      isActive
                        ? 'bg-white border-[#E2E8F0] shadow-[0_12px_32px_rgba(0,20,40,0.06)]'
                        : 'bg-transparent border-transparent hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`font-mono text-xs font-semibold mt-1 px-2 py-0.5 rounded-md ${
                          isActive
                            ? 'bg-[#FCCB1A] text-[#001428]'
                            : 'text-[#64748B] bg-[#F1F5F9]'
                        }`}
                      >
                        {step.num}
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-semibold text-[#001A3B]">
                          {step.title}
                        </h3>
                        {isActive && (
                          <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                            {step.desc}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
              <p className="text-xs text-[#64748B] px-2 pt-1">
                {t.stepsSection.exampleCaption}
              </p>
            </div>

            {/* Right: macOS Browser Window Container (hosts Flow / 3D Mobile Wallet / Themes) */}
            <div className="lg:col-span-7 rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_20px_55px_rgba(0,20,40,0.08)] overflow-hidden">
              {/* macOS Window Chrome Top Bar */}
              <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div dir="ltr" className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FCCB1A]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  </div>
                  <span className="text-[11px] font-mono text-[#64748B] bg-white border border-[#E2E8F0] px-2.5 py-0.5 rounded-md">
                    app.dinari.dz
                  </span>
                </div>

                {/* Inner Preview Tabs */}
                <div className="inline-flex p-0.5 rounded-full bg-[#E2E8F0]/70 text-[11px] font-semibold">
                  {(
                    [
                      { id: 'flow', label: t.stepsSection.tabWalkthrough },
                      { id: 'mobile', label: t.stepsSection.tabMobile },
                      { id: 'themes', label: t.stepsSection.tabStudio },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setShowcaseTab(tab.id)}
                      className={`px-3 py-1 rounded-full transition-colors ${
                        showcaseTab === tab.id
                          ? 'bg-[#001428] text-white'
                          : 'text-[#475569] hover:text-[#001A3B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* macOS Window Viewport Content */}
              <div className="p-4 sm:p-6">
                {showcaseTab === 'flow' && (
                  <StepMiniVisual activeStep={activeStep} locale={locale} />
                )}
                {showcaseTab === 'mobile' && (
                  <div className="rounded-2xl bg-dinari-showcase p-4 sm:p-6 overflow-hidden">
                    <HeroFloatingPhone locale={locale} />
                  </div>
                )}
                {showcaseTab === 'themes' && (
                  <StorefrontGalleryPreview locale={locale} compact />
                )}
              </div>
            </div>
          </div>

          {/* Bottom Channel & Safety Pills Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {t.stepsSection.channelPills.map((ch) => (
              <span
                key={ch}
                className="px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#475569]"
              >
                {ch}
              </span>
            ))}
            <span className="px-3.5 py-1.5 rounded-full bg-[#10B981]/12 border border-[#10B981]/30 text-xs font-semibold text-[#065F46]">
              {t.stepsSection.safetyPill}
            </span>
          </div>
        </section>

        {/* =================================================================
            SECTION 5 — THREE-COLUMN AUDIENCE USE CASES
        ================================================================== */}
        <section className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading text-3xl sm:text-[2.5rem] font-semibold text-[#001A3B] leading-[1.18] mb-2.5">
              {t.audiences.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {t.audiences.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.audiences.cards.map((card) => (
              <div
                key={card.eyebrow}
                className="rounded-3xl bg-white/85 border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#0D7377] mb-3">
                    {card.eyebrow}
                  </span>
                  <p className="font-heading text-lg font-semibold text-[#001A3B] leading-snug mb-5">
                    {card.hook}
                  </p>
                  <div className="rounded-2xl bg-[#F4F9FF] border border-[#BBDEFB]/60 p-4 mb-4">
                    <div className="font-heading text-2xl font-semibold text-[#001A3B]">
                      {card.statValue}
                    </div>
                    <p className="text-xs text-[#475569] mt-0.5">{card.statLabel}</p>
                  </div>
                  <p className="text-xs text-[#64748B] mb-5">{card.attribution}</p>
                </div>
                <a
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D7377] hover:underline"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================
            SECTION 6 — SOFT PASTEL COMPARISON PANEL + 4-THEME STUDIO
        ================================================================== */}
        <section id="before-after" className="site-container">
          <div className="rounded-[2rem] dinari-pastel-panel border border-[#0D7377]/20 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0D7377] mb-2">
                  {t.beforeAfter.eyebrow}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#001A3B] leading-tight mb-3">
                  {t.beforeAfter.title}
                </h2>
                <p className="text-sm text-[#475569] mb-6">{t.beforeAfter.subtitle}</p>

                <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
                  <div className="grid grid-cols-2 bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold">
                    <div className="px-4 py-2.5 text-[#64748B] border-e border-[#E2E8F0]">
                      {t.beforeAfter.dmColTitle}
                    </div>
                    <div className="px-4 py-2.5 text-[#0D7377]">
                      {t.beforeAfter.dinariColTitle}
                    </div>
                  </div>
                  <div className="divide-y divide-[#E2E8F0]">
                    {t.beforeAfter.rows.map((r) => (
                      <div key={r.before} className="grid grid-cols-2 text-xs">
                        <div className="px-4 py-3 text-[#64748B] border-e border-[#E2E8F0] flex items-start gap-2">
                          <X className="w-3.5 h-3.5 text-rose-500 flex-shrink-0 mt-0.5" />
                          <span>{r.before}</span>
                        </div>
                        <div className="px-4 py-3 font-medium text-[#001A3B] flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                          <span>{r.after}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-[#E2E8F0] p-4 sm:p-5 shadow-xs">
                  <StorefrontGalleryPreview locale={locale} compact />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 7 — SIMULATOR + OUTLY GRADIENT-FRAMED OFFER & TIERS
        ================================================================== */}
        <section id="pricing" className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0D7377] mb-2">
              {t.pricingSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-[2.5rem] font-semibold text-[#001A3B] leading-[1.18] mb-3">
              {t.pricingSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {t.pricingSection.subtitle}
            </p>
          </div>

          <CommissionSimulator
            locale={locale}
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />

          {/* Signature 1px Gradient-Bordered Offer Card */}
          <div className="dinari-gradient-frame p-px rounded-[2rem] shadow-[0_18px_50px_rgba(0,20,40,0.06)]">
            <div className="bg-white rounded-[calc(2rem-1px)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Universal Guarantees */}
              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0D7377] mb-2">
                    {t.pricingSection.eyebrow}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold text-[#001A3B] mb-4">
                    {t.pricingSection.guaranteeBoxTitle}
                  </h3>
                  <ul className="space-y-3 mb-6">
                    {t.pricingSection.guarantees.map((g) => (
                      <li key={g} className="flex items-start gap-3 text-sm text-[#475569]">
                        <span className="w-5 h-5 rounded-full bg-[#0D7377]/12 text-[#0D7377] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[2.6]" />
                        </span>
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 p-4">
                  <p className="text-xs font-semibold text-[#065F46] mb-1">
                    {t.pricingSection.guaranteeBoxTitle}
                  </p>
                  <p className="text-xs text-[#065F46]/90 leading-relaxed">
                    {t.pricingSection.guaranteeBoxDesc}
                  </p>
                </div>
              </div>

              {/* Right: Interactive 4 Plans Grid */}
              <div className="lg:col-span-7 bg-[#F8FAFC] p-6 sm:p-9 border-t lg:border-t-0 lg:border-s border-[#E2E8F0]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {PRICING_TIERS.map((tier) => {
                    const isSelected = selectedPlan === tier.id
                    const isExpanded = Boolean(expandedPlanIds[tier.id])
                    const rateFormatted =
                      locale === 'en'
                        ? `${tier.ratePercent}%`
                        : `${tier.ratePercent.toString().replace('.', ',')} %`
                    return (
                      <div
                        key={tier.id}
                        className={`rounded-2xl bg-white p-5 border flex flex-col justify-between transition-all ${
                          isSelected
                            ? 'border-[#0D7377] ring-2 ring-[#0D7377]/15'
                            : tier.goldBorder
                              ? 'border-[#FCCB1A]'
                              : 'border-[#E2E8F0]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="font-heading text-base font-semibold text-[#001A3B]">
                              {tier.name}
                            </h4>
                            {tier.badge && (
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  tier.goldBorder
                                    ? 'bg-[#FCCB1A] text-[#001428]'
                                    : 'bg-[#0D7377] text-white'
                                }`}
                              >
                                {tier.badge[locale]}
                              </span>
                            )}
                          </div>
                          <div className="flex items-baseline gap-1 mt-2">
                            <span className="font-heading text-2xl font-semibold text-[#001A3B] tabular-nums">
                              {new Intl.NumberFormat(numFormatLocale).format(tier.monthlyDzd)} {currencyUnit}
                            </span>
                            <span className="text-[11px] text-[#64748B]">
                              {t.pricingSection.perMonth}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#0D7377] mb-2">
                            {rateFormatted} {t.pricingSection.onSalesNote}
                          </p>
                          <p className="text-xs text-[#475569] leading-relaxed mb-3">
                            {tier.summary[locale]}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPlanIds((prev) => ({
                                ...prev,
                                [tier.id]: !prev[tier.id],
                              }))
                            }
                            className="text-[11px] font-semibold text-[#0D7377] inline-flex items-center gap-1 mb-2"
                            aria-expanded={isExpanded}
                          >
                            <span>
                              {isExpanded ? t.pricingSection.hideIncluded : t.pricingSection.seeIncluded}
                            </span>
                            <ChevronDown
                              className={`w-3 h-3 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          {isExpanded && (
                            <ul className="space-y-1.5 text-[11px] text-[#475569] mb-3 pt-2 border-t border-[#E2E8F0]">
                              {tier.extraFeatures[locale].map((feat) => (
                                <li key={feat} className="flex items-start gap-1.5">
                                  <Check className="w-3 h-3 text-[#10B981] flex-shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                              {tier.breakEven && (
                                <li className="font-medium text-[#001A3B] pt-1">
                                  {tier.breakEven[locale]}
                                </li>
                              )}
                            </ul>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedPlan(tier.id)}
                          className={`w-full py-2 px-3 rounded-full text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'bg-[#001428] text-white'
                              : 'bg-[#F8FAFC] text-[#001A3B] border border-[#E2E8F0] hover:border-[#0D7377]'
                          }`}
                        >
                          {t.pricingSection.chooseOffer}
                        </button>
                      </div>
                    )
                  })}
                </div>

                <a
                  href="#download"
                  className="w-full py-3.5 px-6 rounded-full bg-[#001428] text-white font-semibold text-sm hover:bg-[#001A3B] transition-colors flex items-center justify-center gap-2"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>
                <p className="text-[11px] text-[#64748B] text-center mt-2.5">
                  {t.pricingSection.ctaNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 8 — SECURITY & HONEST ROLLOUT + PARCEL TRACKING + ACCESS
        ================================================================== */}
        <section id="security" className="site-container space-y-10">
          <div className="rounded-3xl bg-white/90 border border-[#E2E8F0] p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-3.5">
                <SecurityShieldSvg />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D7377]">
                    {t.securitySection.eyebrow}
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#001A3B]">
                    {t.securitySection.title}
                  </h2>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] max-w-md">
                {t.securitySection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {t.securitySection.col1Points.map((pt) => (
                  <div
                    key={pt.title}
                    className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]"
                  >
                    <h3 className="font-heading text-sm font-semibold text-[#001A3B] mb-1">
                      {pt.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{pt.desc}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {t.securitySection.col2Items.map((item) => {
                  const isReady = item.status === 'ready'
                  const isPending = item.status === 'pending'
                  return (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5">
                        {isReady ? (
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                        ) : isPending ? (
                          <Hourglass className="w-4 h-4 text-[#F59E0B] flex-shrink-0" />
                        ) : (
                          <Clock className="w-4 h-4 text-[#64748B] flex-shrink-0" />
                        )}
                        <span className="text-xs sm:text-sm font-semibold text-[#001A3B]">
                          {item.title}
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 self-start sm:self-auto ${
                          isReady
                            ? 'bg-[#10B981]/15 text-[#065F46]'
                            : isPending
                              ? 'bg-[#FCCB1A] text-[#001428]'
                              : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4F9FF] border border-[#BBDEFB]/60 p-4 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#0D7377] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#475569] leading-relaxed">
                <strong className="text-[#001A3B]">{t.securitySection.platformNoticeTitle}:</strong>{' '}
                {t.securitySection.platformNoticeText}
              </p>
            </div>
          </div>

          <QuickTrackSection locale={locale} />
        </section>

        {/* =================================================================
            SECTION 9 — ACCESS CARDS (WEB PWA & SIGNED ANDROID APK v1.0.0)
        ================================================================== */}
        <section id="download" className="site-container">
          <div className="rounded-[2rem] bg-dinari-showcase text-white p-7 sm:p-11 border border-white/10 shadow-[0_24px_60px_rgba(0,20,40,0.18)]">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FCCB1A] text-[#001428] text-xs font-bold uppercase tracking-wider mb-3">
                {t.downloadSection.eyebrow}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white mb-2.5">
                {t.downloadSection.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                {t.downloadSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="p-6 sm:p-7 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#0D7377] text-white flex items-center justify-center">
                      <Globe className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-slate-100 text-[11px] font-semibold">
                      {t.downloadSection.browserBadge}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-2">
                    {t.downloadSection.browserTitle}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {t.downloadSection.browserDesc}
                  </p>
                </div>
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-white text-[#001428] font-semibold text-sm hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
                >
                  <span>{t.downloadSection.browserCta}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="group p-6 sm:p-7 rounded-3xl bg-white text-[#0F172A] border border-[#E2E8F0] shadow-xl flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between mb-5">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FCCB1A] text-[#001428] text-[11px] font-bold mb-2.5">
                      {t.downloadSection.androidBadge}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-[#001A3B] mb-1.5">
                      {t.downloadSection.androidTitle}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {t.downloadSection.androidDesc}
                    </p>
                  </div>

                  <div className="p-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] flex-shrink-0 text-center self-center sm:self-start">
                    <QrCodeSvg ariaLabel={t.downloadSection.qrAriaLabel} />
                    <span className="block text-[10px] font-semibold text-[#475569] mt-1">
                      {t.downloadSection.qrCaption}
                    </span>
                  </div>
                </div>

                <div>
                  <a
                    href={APK_DOWNLOAD_URL}
                    download="dinari-app.apk"
                    className="w-full py-3.5 px-5 rounded-full bg-[#FCCB1A] text-[#001428] font-bold text-sm hover:brightness-95 transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-[2px]" />
                    <span>{t.downloadSection.androidCta}</span>
                  </a>
                  <p className="text-[11px] text-[#64748B] text-center mt-2">
                    {t.downloadSection.androidHelp}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-slate-300">{t.downloadSection.storesNote}</p>
          </div>
        </section>

        {/* =================================================================
            SECTION 10 — OUTLY STYLE FAQ ACCORDION
        ================================================================== */}
        <section id="faq" className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0D7377] mb-2">
              {t.faqSection.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-[2.5rem] font-semibold text-[#001A3B]">
              {t.faqSection.title}
            </h2>
          </div>

          <div className="max-w-5xl mx-auto space-y-3">
            {t.faqSection.items.map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={item.q}
                  className={`rounded-3xl border overflow-hidden transition-colors ${
                    isOpen
                      ? 'dinari-pastel-panel border-[#0D7377]/30'
                      : 'bg-white/85 border-[#E2E8F0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:px-7 sm:py-5 text-start transition-colors"
                    aria-expanded={isOpen}
                    aria-controls={`faq-item-${idx}`}
                  >
                    <span className="font-heading text-base sm:text-lg font-semibold text-[#001A3B]">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ArrowDown className="w-4 h-4 text-[#0D7377] flex-shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#0D7377] flex-shrink-0 rtl:rotate-180" />
                    )}
                  </button>
                  <div
                    id={`faq-item-${idx}`}
                    className={`grid-accordion ${isOpen ? 'is-open' : ''}`}
                  >
                    <div className="grid-accordion-inner">
                      <div className="px-5 sm:px-7 pb-5 sm:pb-6 text-sm sm:text-base text-[#475569] leading-relaxed">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* =================================================================
            SECTION 11 — 58-WILAYA ONBOARDING CONTACT FORM
        ================================================================== */}
        <ContactFormSection locale={locale} />
      </main>

      {/* ===================================================================
          OUTLY LIGHT FOOTER + OVERSIZED CROPPED WORDMARK
      ==================================================================== */}
      <footer className="bg-white border-t border-[#E2E8F0] pt-14 overflow-hidden">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            {/* Left Brand */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="relative w-8 h-8 flex-shrink-0">
                  <Image
                    src="/images/dinari-logo.png"
                    alt="Dinari"
                    fill
                    sizes="32px"
                    className="object-contain"
                  />
                </div>
                <span className="font-heading text-xl font-semibold text-[#001A3B]">
                  Dinari
                </span>
              </Link>
              <p className="text-sm text-[#475569] leading-relaxed max-w-xs">
                {t.footer.tagline}
              </p>
              <p className="inline-flex items-center gap-2 text-xs text-[#64748B]">
                <MapPin className="w-3.5 h-3.5 text-[#0D7377]" />
                <span>{t.footer.address}</span>
              </p>
            </div>

            {/* 4 Clean Outly Columns */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#001A3B] mb-4">
                {t.footer.colPlatformTitle}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                <li>
                  <a href="#method" className="hover:text-[#001A3B] transition-colors">
                    {t.nav.method}
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="hover:text-[#001A3B] transition-colors">
                    {t.nav.workflow}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#001A3B] transition-colors">
                    {t.nav.pricing}
                  </a>
                </li>
                <li>
                  <a href="#security" className="hover:text-[#001A3B] transition-colors">
                    {t.securitySection.eyebrow}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#001A3B] mb-4">
                {t.footer.colSolutionsTitle}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                <li>
                  <a href="#workflow" className="hover:text-[#001A3B] transition-colors">
                    {t.stepsSection.tabWalkthrough}
                  </a>
                </li>
                <li>
                  <a href="#before-after" className="hover:text-[#001A3B] transition-colors">
                    {t.stepsSection.tabStudio}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#001A3B] transition-colors">
                    {t.pricingSection.simTitle}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#001A3B] mb-4">
                {t.footer.colAccessTitle}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                <li>
                  <a
                    href={WEB_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#001A3B] transition-colors"
                  >
                    {t.downloadSection.browserCta}
                  </a>
                </li>
                <li>
                  <a
                    href={APK_DOWNLOAD_URL}
                    download="dinari-app.apk"
                    className="hover:text-[#001A3B] transition-colors"
                  >
                    {t.downloadSection.androidCta}
                  </a>
                </li>
                <li>
                  <Link href="/track" className="hover:text-[#001A3B] transition-colors">
                    {t.nav.track}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#001A3B] mb-4">
                {t.footer.colCompanyTitle}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#475569]">
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#0D7377] flex-shrink-0" />
                  <a href="mailto:contact@dinari.dz" className="hover:text-[#001A3B] truncate">
                    contact@dinari.dz
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#0D7377] flex-shrink-0" />
                  <a href="tel:+213794461481" dir="ltr" className="hover:text-[#001A3B]">
                    +213 (0) 794 46 14 81
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('legal')}
                    className="hover:text-[#001A3B] transition-colors"
                  >
                    {t.footer.legalNotice}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-[#001A3B] transition-colors"
                  >
                    {t.footer.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCookieConsent('pending')}
                    className="hover:text-[#001A3B] transition-colors"
                  >
                    {t.footer.cookies}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="py-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
            <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
            <p>www.dinari.dz</p>
          </div>
        </div>

        {/* Outly Signature Massive Subtle Bottom Wordmark */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none text-center font-heading font-semibold text-[22vw] sm:text-[180px] lg:text-[230px] leading-[0.76] tracking-tight text-[#001A3B]/[0.045] -mb-2"
        >
          Dinari
        </div>
      </footer>

      {/* Minimal Cookie Banner */}
      {cookieConsent === 'pending' && (
        <div
          className="fixed bottom-4 left-4 right-4 z-40 max-w-xl mx-auto rounded-2xl bg-[#001428]/95 text-white border border-white/15 p-4 sm:p-5 shadow-2xl backdrop-blur-md"
          role="region"
          aria-label={t.footer.cookies}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Cookie className="w-5 h-5 text-[#FCCB1A] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-200 leading-relaxed">
                {t.cookiesBanner.text}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCookieChoice('refused')}
                className="px-4 py-2 rounded-full border border-white/25 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                {t.cookiesBanner.refuse}
              </button>
              <button
                type="button"
                onClick={() => handleCookieChoice('accepted')}
                className="px-4 py-2 rounded-full bg-[#FCCB1A] text-[#001428] text-xs font-bold hover:brightness-95 transition-colors"
              >
                {t.cookiesBanner.accept}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legal Notice / Privacy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E2E8F0] text-[#0F172A] max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-xl font-semibold text-[#001A3B]">
                {legalModal === 'legal' ? t.footer.legalNotice : t.footer.privacy}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-[#475569]"
                aria-label={t.nav.closeMenu}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'legal' ? (
              <div className="space-y-3 text-sm text-[#475569] leading-relaxed">
                <p>
                  <strong className="text-[#001A3B]">{t.legalModal.publisherLabel}:</strong>{' '}
                  {t.legalModal.publisherValue}
                </p>
                <p>
                  <strong className="text-[#001A3B]">{t.legalModal.registrationLabel}:</strong>{' '}
                  {t.legalModal.registrationValue}
                </p>
                <p>
                  <strong className="text-[#001A3B]">{t.legalModal.contactLabel}:</strong>{' '}
                  contact@dinari.dz • +213 (0) 794 46 14 81
                </p>
                <p>
                  <strong className="text-[#001A3B]">{t.legalModal.activityLabel}:</strong>{' '}
                  {t.legalModal.activityValue}
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-[#475569] leading-relaxed">
                <p>
                  <strong className="text-[#001A3B]">{t.legalModal.privacyDataLabel}:</strong>{' '}
                  {t.legalModal.privacyDataValue}
                </p>
                <p>
                  <strong className="text-[#001A3B]">{t.legalModal.privacyCookiesLabel}:</strong>{' '}
                  {t.legalModal.privacyCookiesValue}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
