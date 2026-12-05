'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Truck,
  ShoppingBag,
  AlertTriangle,
  MapPin,
  QrCode,
  Send,
  Wallet,
  Zap,
  User,
  Home,
  Menu,
  Wifi,
  Battery,
} from 'lucide-react'
import { STOREFRONT_THEMES, type Locale } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'

/**
 * 3D extruded Dinari twin-diamond brand mark for the Hero right column.
 */
export function HeroDinari3DMark({ compact = false }: { compact?: boolean }) {
  const uid = useId().replace(/:/g, '')
  const faceId = `dinari3dFace-${uid}`
  const bevelId = `dinari3dBevel-${uid}`
  const sideId = `dinari3dSide-${uid}`
  const shadowId = `dinariShadowBlur-${uid}`
  // Exact 2x2 slanted Dinari geometry: corner-to-corner kiss along y=140
  const blocks = [
    // Top-left (rounded top-left)
    'M 82 58 Q 88 40 106 40 L 176 40 L 128 140 L 40 140 Z',
    // Top-right (rounded top-left)
    'M 258 58 Q 264 40 282 40 L 352 40 L 304 140 L 216 140 Z',
    // Bottom-left (rounded bottom-right)
    'M 128 140 L 216 140 L 174 222 Q 168 240 150 240 L 80 240 Z',
    // Bottom-right (rounded bottom-right)
    'M 304 140 L 392 140 L 350 222 Q 344 240 326 240 L 256 240 Z',
  ]

  // 26 sub-pixel steps eliminate sawtooth ridges for a smooth solid 3D extrusion
  const depthSteps = Array.from({ length: 26 }, (_, i) => 18 - i * 0.68)

  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto flex items-center justify-center select-none ${
        compact ? 'w-20 sm:w-28 py-1' : 'w-full max-w-[360px] sm:max-w-[400px] py-4'
      }`}
      style={{ perspective: '1000px' }}
    >
      {/* Ambient gold & teal soft glow */}
      <div className="absolute inset-4 rounded-full bg-radial from-[#FCCB1A]/25 via-[#0D7377]/10 to-transparent blur-2xl pointer-events-none" />

      <div
        className="relative w-full transition-transform duration-500 ease-out hover:scale-[1.03]"
        style={{
          transform: 'rotateX(10deg) rotateY(-14deg) rotateZ(-2deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        <svg
          viewBox="0 0 432 290"
          className="w-full h-auto drop-shadow-[0_22px_34px_rgba(0,20,40,0.18)]"
        >
          <defs>
            <linearGradient id={faceId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF099" />
              <stop offset="35%" stopColor="#FFD83D" />
              <stop offset="75%" stopColor="#FCCB1A" />
              <stop offset="100%" stopColor="#EEA800" />
            </linearGradient>
            <linearGradient id={bevelId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFBE0" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D99400" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id={sideId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D69500" />
              <stop offset="100%" stopColor="#946200" />
            </linearGradient>
            <filter id={shadowId} x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          {/* Soft diffused ground shadow */}
          <ellipse
            cx="206"
            cy="252"
            rx="124"
            ry="13"
            fill="rgba(0, 26, 59, 0.16)"
            filter={`url(#${shadowId})`}
          />

          {/* Smooth solid 3D extrusion body */}
          <g fill={`url(#${sideId})`}>
            {depthSteps.map((offset) => (
              <g key={offset} transform={`translate(${offset * 0.72}, ${offset})`}>
                {blocks.map((d, bIdx) => (
                  <path key={bIdx} d={d} />
                ))}
              </g>
            ))}
          </g>

          {/* Front glossy face */}
          <g fill={`url(#${faceId})`} stroke={`url(#${bevelId})`} strokeWidth="1.5">
            {blocks.map((d, bIdx) => (
              <path key={bIdx} d={d} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}

export function HeroFloatingPhone({ locale }: { locale: Locale }) {
  const [walletMode, setWalletMode] = useState<'personal' | 'pro'>('personal')
  const t = COPY[locale].hero
  const isPro = walletMode === 'pro'
  const isRtl = locale === 'ar'

  return (
    <div
      dir="ltr"
      className="relative w-full max-w-[540px] mx-auto pt-4 pb-10 sm:px-2 hover-pause-float animate-phone-enter select-none"
    >
      {/* Subtle Ambient Radial Glow Behind Mockup */}
      <div
        className="absolute inset-8 rounded-full bg-[#0D7377]/35 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* ================================================================
          FLOATING ORBITAL FEATURE MEDALLIONS (Chargily-style depth orbs)
      ================================================================= */}
      {/* Top-Right Gold Orb: Instant P2P */}
      <div
        className="hidden sm:flex absolute top-2 right-4 z-10 w-15 h-15 rounded-full bg-gradient-to-br from-[#FCCB1A] to-[#F59E0B] text-[#001428] items-center justify-center shadow-[0_14px_28px_rgba(0,11,26,0.4)] border-2 border-white/40 animate-bubble-float rotate-12"
        aria-hidden="true"
      >
        <Zap className="w-7 h-7 stroke-[2.5]" />
      </div>

      {/* Mid-Right Navy/Teal Orb: 58-Wilaya Express Dispatch */}
      <div
        className="hidden sm:flex absolute top-24 right-1 z-10 w-15 h-15 rounded-full bg-gradient-to-br from-[#001A3B] to-[#0D7377] text-white items-center justify-center shadow-[0_14px_28px_rgba(0,11,26,0.45)] border-2 border-white/25 animate-bubble-float -rotate-6"
        style={{ animationDelay: '1.1s' }}
        aria-hidden="true"
      >
        <Truck className="w-6 h-6 text-[#FCCB1A]" />
      </div>

      {/* Mid-Left Teal Orb: Storefront Bag */}
      <div
        className="hidden sm:flex absolute bottom-36 left-5 z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#0D7377] text-white items-center justify-center shadow-[0_12px_24px_rgba(0,11,26,0.4)] border-2 border-white/30 animate-bubble-float -rotate-12"
        style={{ animationDelay: '0.6s' }}
        aria-hidden="true"
      >
        <ShoppingBag className="w-6 h-6" />
      </div>

      {/* Bottom-Left Green Orb: QR & Verified Security */}
      <div
        className="hidden sm:flex absolute bottom-14 left-12 z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#63A047] to-[#10B981] text-[#001428] items-center justify-center shadow-[0_12px_24px_rgba(0,11,26,0.4)] border-2 border-white/35 animate-bubble-float rotate-6"
        style={{ animationDelay: '1.8s' }}
        aria-hidden="true"
      >
        <QrCode className="w-6 h-6 stroke-[2.2]" />
      </div>

      {/* ================================================================
          POP-OUT CARD 2 (LOWER-RIGHT, PROTRUDING BEYOND PHONE RIGHT EDGE z-10)
      ================================================================= */}
      <div className="hidden sm:block absolute bottom-14 right-0 z-10 w-[308px] rounded-[20px] bg-gradient-to-br from-[#005C5B] via-[#0D7377] to-[#63A047] py-4 pr-4 pl-[172px] text-white shadow-[0_24px_45px_rgba(0,11,26,0.5)] border border-white/25 overflow-hidden -rotate-2">
        {/* Decorative stylized arc watermark */}
        <div
          className="absolute -left-6 -bottom-6 w-28 h-28 rounded-full border-[14px] border-white/15 pointer-events-none"
          aria-hidden="true"
        />
        <div className="flex justify-end mb-2.5">
          <span
            dir={isRtl ? 'rtl' : 'ltr'}
            className="px-2.5 py-0.5 rounded-full bg-[#FCCB1A] text-[#001428] text-[10px] font-extrabold shadow-xs whitespace-nowrap"
          >
            {t.phoneCardPromoTag}
          </span>
        </div>
        <div className="text-right">
          <p dir={isRtl ? 'rtl' : 'ltr'} className="font-heading text-[13px] font-extrabold leading-tight">
            {t.phoneCardPromoTitle}
          </p>
          <p dir={isRtl ? 'rtl' : 'ltr'} className="text-[10.5px] text-emerald-100 mt-0.5">
            {t.phoneCardPromoSub}
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#FCCB1A]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>dinari</span>
          </div>
        </div>
      </div>

      {/* ================================================================
          CENTER 3D TILTED TITANIUM SMARTPHONE WITH CRISP LIGHT UI (z-20)
      ================================================================= */}
      <div className="relative z-20 mx-auto sm:ml-[104px] w-[264px] sm:w-[266px] dinari-phone-tilt">
        <div className="rounded-[40px] bg-gradient-to-br from-[#646973] via-[#2C2F36] to-[#121418] p-[5px] shadow-[-6px_3px_0_#3A3E46,16px_28px_60px_rgba(0,11,26,0.68)]">
          <div className="rounded-[35px] bg-[#0B0D10] p-[4px]">
            {/* Crisp Light Mobile Screen */}
            <div className="rounded-[31px] bg-[#F8FAFC] text-[#001428] overflow-hidden flex flex-col">
              {/* iOS Status Bar + Dynamic Island */}
              <div className="px-4 pt-2.5 pb-1.5 flex items-center justify-between text-[10px] font-bold text-[#0F172A]">
                <span className="tabular-nums">13:50</span>
                <div className="w-[74px] h-[17px] rounded-full bg-[#0B0D10] flex items-center justify-end px-2">
                  <span className="w-2 h-2 rounded-full bg-[#1E293B] border border-slate-700" />
                </div>
                <div className="flex items-center gap-1 text-[#0F172A]">
                  <Wifi className="w-3 h-3" />
                  <Battery className="w-3.5 h-3.5 fill-current" />
                </div>
              </div>

              {/* Top Header Anchored Safely Right of Top-Left Pop-Out Card */}
              <div className="px-3.5 pt-1 pb-2 flex flex-col items-end gap-1.5">
                <span
                  dir={isRtl ? 'rtl' : 'ltr'}
                  className="font-heading text-xs font-extrabold text-[#001A3B]"
                >
                  {t.phoneScreenTitle}
                </span>
                <div
                  dir={isRtl ? 'rtl' : 'ltr'}
                  className="inline-flex p-0.5 rounded-lg bg-[#E2E8F0] text-[9px] font-bold"
                  role="tablist"
                  aria-label="Dual wallet preview"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isPro}
                    onClick={() => setWalletMode('personal')}
                    className={`px-2 py-0.5 rounded-md transition-colors whitespace-nowrap ${
                      !isPro ? 'bg-[#001A3B] text-white' : 'text-[#475569]'
                    }`}
                  >
                    {t.walletPersonalTab}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isPro}
                    onClick={() => setWalletMode('pro')}
                    className={`px-2 py-0.5 rounded-md transition-colors whitespace-nowrap ${
                      isPro ? 'bg-[#001A3B] text-white' : 'text-[#475569]'
                    }`}
                  >
                    {t.walletProTab}
                  </button>
                </div>
              </div>

              <div dir={isRtl ? 'rtl' : 'ltr'} className="px-3.5 pb-3 space-y-2.5">
                {/* Compact Balance Strip Below Pop-Out Overlap */}
                <div className="rounded-xl bg-white border border-[#E2E8F0] px-2.5 py-2 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-lg bg-[#001A3B] text-[#FCCB1A] flex items-center justify-center flex-shrink-0">
                      <Wallet className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[8px] font-semibold text-[#64748B] truncate">
                        {isPro ? t.phoneProBalanceLabel : t.phoneBalanceLabel}
                      </p>
                      <p className="font-heading text-xs font-extrabold text-[#001A3B] tabular-nums leading-tight">
                        {isPro ? t.phoneProBalanceVal : t.phoneBalanceVal}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#FCCB1A] text-[#001428] text-[9px] font-extrabold shrink-0">
                    {t.phoneQuickEscrow}
                  </span>
                </div>

                {/* Quick Services Row */}
                <div>
                  <p className="text-[9px] font-bold text-[#001A3B] mb-1.5">
                    {t.phoneActionHeading}
                  </p>
                  <div className="grid grid-cols-4 gap-1.5 text-center">
                    <div className="rounded-xl bg-white border border-[#E2E8F0] p-1.5 flex flex-col items-center gap-1">
                      <span className="w-6 h-6 rounded-lg bg-[#0D7377]/12 text-[#0D7377] flex items-center justify-center">
                        <Send className="w-3 h-3" />
                      </span>
                      <span className="text-[8px] font-bold text-[#0F172A] whitespace-nowrap">
                        {t.phoneQuickP2P}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white border border-[#E2E8F0] p-1.5 flex flex-col items-center gap-1">
                      <span className="w-6 h-6 rounded-lg bg-[#001A3B]/10 text-[#001A3B] flex items-center justify-center">
                        <QrCode className="w-3 h-3" />
                      </span>
                      <span className="text-[8px] font-bold text-[#0F172A] whitespace-nowrap">
                        {t.phoneQuickQR}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white border border-[#E2E8F0] p-1.5 flex flex-col items-center gap-1">
                      <span className="w-6 h-6 rounded-lg bg-[#63A047]/15 text-[#065F46] flex items-center justify-center">
                        <ShieldCheck className="w-3 h-3" />
                      </span>
                      <span className="text-[8px] font-bold text-[#0F172A] whitespace-nowrap">
                        {t.phoneQuickEscrow}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white border border-[#E2E8F0] p-1.5 flex flex-col items-center gap-1">
                      <span className="w-6 h-6 rounded-lg bg-[#FCCB1A]/30 text-[#001428] flex items-center justify-center">
                        <Truck className="w-3 h-3" />
                      </span>
                      <span className="text-[8px] font-bold text-[#0F172A] whitespace-nowrap">
                        58W
                      </span>
                    </div>
                  </div>
                </div>

                {/* Featured Horizontal Escrow Card Fan */}
                <div>
                  <p className="text-[9px] font-bold text-[#001A3B] mb-1.5">
                    {t.phoneCardsHeading}
                  </p>
                  <div className="flex items-stretch gap-1.5 overflow-hidden">
                    <div className="w-5 rounded-xl bg-gradient-to-b from-[#0D7377] to-[#005C5B] opacity-85 shrink-0" />
                    <div className="flex-1 rounded-xl bg-gradient-to-br from-[#001A3B] via-[#003E52] to-[#0D7377] p-2.5 text-white relative overflow-hidden shadow-sm">
                      <div
                        className="absolute -left-3 -bottom-3 w-14 h-14 rounded-full border-[6px] border-white/15 pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[8px] font-bold text-slate-200">
                          {t.phoneFooterNetwork}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-[#FCCB1A] text-[#001428] text-[8px] font-extrabold">
                          {t.phoneCardPromoTag}
                        </span>
                      </div>
                      <p className="font-heading text-xs font-extrabold leading-tight">
                        {t.phoneCardPromoTitle}
                      </p>
                      <p className="text-[9px] text-emerald-200 mt-0.5">
                        {t.phoneCardPromoSub}
                      </p>
                    </div>
                    <div className="w-5 rounded-xl bg-gradient-to-b from-[#63A047] to-[#10B981] opacity-85 shrink-0" />
                  </div>
                </div>

                {/* Latest Activity Row */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-bold text-[#001A3B]">
                      {t.phoneActivityHeading}
                    </span>
                    <span className="text-[8px] font-semibold text-[#0D7377]">
                      {t.phoneViewAll}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white border border-[#E2E8F0] px-2.5 py-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-[#10B981]/15 text-[#065F46] flex items-center justify-center flex-shrink-0">
                        {isPro ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-[#001A3B] whitespace-nowrap">
                          {isPro ? t.phoneProNotifTitle : t.phoneNotifTitle}
                        </p>
                        <p className="text-[8px] text-[#64748B] truncate">
                          {t.phoneActivityDate}
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-extrabold text-[#059669] whitespace-nowrap shrink-0 tabular-nums">
                      {isPro ? t.phoneActivityAmountPro : t.phoneActivityAmountPersonal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Navigation Bar Inside Phone */}
              <div className="mt-auto bg-white border-t border-[#E2E8F0] px-4 py-2 flex items-center justify-between text-[#64748B]">
                <User className="w-3.5 h-3.5" />
                <QrCode className="w-3.5 h-3.5" />
                <span className="w-7 h-7 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[#001A3B] shadow-2xs">
                  <Home className="w-3.5 h-3.5" />
                </span>
                <span className="w-6 h-6 rounded-lg bg-[#0D7377]/12 text-[#0D7377] flex items-center justify-center">
                  <Wallet className="w-3.5 h-3.5" />
                </span>
                <Menu className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          POP-OUT CARD 1 (TOP-LEFT OVER BESEL EDGE ONLY, z-30)
      ================================================================= */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="mt-4 sm:mt-0 sm:absolute sm:top-4 sm:left-0 z-30 mx-auto w-[235px] sm:w-[168px] rounded-[20px] bg-gradient-to-br from-[#001A3B] via-[#073B5B] to-[#0D7377] p-3.5 sm:p-4 text-white shadow-[0_22px_48px_rgba(0,11,26,0.55)] border border-white/25 overflow-hidden -rotate-2 sm:-rotate-6"
      >
        <ShieldCheck
          className="absolute right-1 -bottom-3 w-20 h-20 text-white/10 pointer-events-none"
          aria-hidden="true"
        />
        <p className="text-[10px] sm:text-[11px] font-medium text-slate-200 relative z-10 leading-snug">
          {isPro ? t.phoneProBalanceLabel : t.phoneBalanceLabel}
        </p>
        <p className="font-heading text-xl sm:text-[22px] font-extrabold text-white tabular-nums tracking-tight mt-0.5 relative z-10">
          {isPro ? t.phoneProBalanceVal : t.phoneBalanceVal}
        </p>
        <div className="mt-3.5 flex items-center justify-between relative z-10">
          <span className="w-6 h-6 rounded-lg bg-white/15 flex items-center justify-center">
            <Wallet className="w-3.5 h-3.5 text-white" />
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FCCB1A] text-[#001428] text-[9px] sm:text-[10px] font-extrabold shadow-sm">
            <ShieldCheck className="w-3 h-3" />
            <span>{t.phoneQuickEscrow}</span>
          </span>
        </div>
      </div>

      {/* Floating Bottom Gold Protection Badge */}
      <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-0 sm:left-8 z-30 animate-bubble-float flex justify-center">
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#FCCB1A] text-[#001428] shadow-[0_14px_30px_rgba(0,11,26,0.38)] border border-white/40"
        >
          <ShieldCheck className="w-4 h-4 text-[#001428] flex-shrink-0" />
          <span className="text-[11px] sm:text-xs font-extrabold whitespace-nowrap">
            {t.phoneShieldPill}
          </span>
        </div>
      </div>
    </div>
  )
}

export function StepMiniVisual({
  activeStep,
  locale,
}: {
  activeStep: number
  locale: Locale
}) {
  const [disputeMode, setDisputeMode] = useState(false)
  const step = COPY[locale].stepsSection.steps[activeStep]

  return (
    <div
      key={activeStep}
      className="animate-step-card rounded-[24px] bg-white border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,26,59,0.06)] p-5 sm:p-6 flex flex-col justify-between min-h-[205px]"
    >
      <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#E2E8F0]">
        <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#0D7377]">
          {step.num} / 04
        </span>
        {activeStep === 0 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/15 text-[#92400E] text-xs font-bold border border-[#F59E0B]/30">
            <Lock className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{step.pill}</span>
          </span>
        )}
        {activeStep === 1 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D7377]/10 text-[#0D7377] text-xs font-bold border border-[#0D7377]/20">
            <Truck className="w-3.5 h-3.5" />
            <span>{step.pill}</span>
          </span>
        )}
        {activeStep === 2 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCCB1A] text-[#001428] text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{step.pill}</span>
          </span>
        )}
        {activeStep === 3 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 text-[#065F46] text-xs font-bold border border-[#10B981]/30">
            <svg className="w-4 h-4 text-[#10B981]" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-draw-check"
              />
            </svg>
            <span>{step.pill}</span>
          </span>
        )}
      </div>

      {/* Interactive Story Visual Area */}
      <div className="my-4">
        {activeStep === 0 && (
          <div className="p-4 rounded-2xl bg-[#F4F9FF] border border-[#BBDEFB]/60 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#F59E0B] text-[#001428] flex items-center justify-center flex-shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#001A3B]">
                  {locale === 'ar'
                    ? 'حقيبة جلدية — 2,000 دج'
                    : locale === 'en'
                      ? 'Handcrafted leather bag — 2,000 DZD'
                      : 'Sac en cuir — 2 000 DA'}
                </p>
                <p className="text-xs text-[#475569]">
                  {locale === 'ar'
                    ? 'بشار ← الجزائر العاصمة'
                    : locale === 'en'
                      ? 'Béchar ← Algiers Storefront'
                      : 'Béchar ← Boutique Alger'}
                </p>
              </div>
            </div>
            <span className="text-xs font-extrabold text-[#92400E] bg-[#F59E0B]/15 px-2.5 py-1 rounded-lg">
              {step.pill}
            </span>
          </div>
        )}

        {activeStep === 1 && (
          <div className="p-5 rounded-2xl bg-[#F4F9FF] border border-[#BBDEFB]/60">
            <div className="flex items-center justify-between text-xs font-bold text-[#001A3B] mb-4">
              <span>{locale === 'ar' ? 'الجزائر' : locale === 'en' ? 'Algiers' : 'Alger'}</span>
              <span>{locale === 'ar' ? 'بشار (58 ولاية)' : 'Béchar'}</span>
            </div>
            <div className="relative h-2 bg-[#E2E8F0] rounded-full flex items-center">
              <div className="h-full w-3/4 bg-[#10B981] rounded-full" />
              <div className="animate-truck-cruise absolute left-1/4 -top-3.5 w-9 h-9 rounded-full bg-[#0D7377] text-white flex items-center justify-center shadow-md">
                <Truck className="w-4 h-4" />
              </div>
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-[#F4F9FF] border border-[#BBDEFB]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#001A3B]">
                  {disputeMode
                    ? locale === 'ar'
                      ? 'تم تجميد الدفع وفتح تحقق'
                      : locale === 'en'
                        ? 'Payout paused for review'
                        : 'Versement bloqué pour vérification'
                    : locale === 'ar'
                      ? 'هل الطرد مطابق لطلبك؟'
                      : locale === 'en'
                        ? 'Does the parcel match your order?'
                        : 'Le colis est-il conforme à votre commande ?'}
                </p>
                <p className="text-xs text-[#475569] mt-0.5">
                  {locale === 'ar'
                    ? 'يمكنك التجميد بنقرة واحدة قبل التأكيد'
                    : locale === 'en'
                      ? 'Pause payout in one tap if anything looks off'
                      : 'Bloquez le déblocage en 1 clic si besoin'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDisputeMode(!disputeMode)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex-shrink-0 inline-flex items-center gap-1.5 ${
                  disputeMode
                    ? 'bg-[#0D7377] text-white'
                    : 'bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>
                  {disputeMode
                    ? locale === 'ar'
                      ? 'العودة للتحقق'
                      : locale === 'en'
                        ? 'Reset check'
                        : 'Revenir à la validation'
                    : locale === 'ar'
                      ? 'تجميد وطلب تحقق'
                      : locale === 'en'
                        ? 'Pause payout'
                        : 'Bloquer le versement'}
                </span>
              </button>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className="p-4 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/35 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#10B981] text-[#001428] flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-draw-check"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#001A3B]">
                  {locale === 'ar'
                    ? 'استلام مؤكد ← تم الدفع للبائع'
                    : locale === 'en'
                      ? 'Confirmed → Seller settled immediately'
                      : 'Réception validée → Vendeur payé'}
                </p>
                <p className="text-xs text-[#065F46] font-medium">
                  {locale === 'ar'
                    ? '+2,000 دج صافية في محفظة البائع'
                    : locale === 'en'
                      ? '+2,000 DZD net on Ed Dhamen plan'
                      : '+2 000 DA nets (offre Ed Dhamen)'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
        {step.desc}
      </p>
    </div>
  )
}

export function StorefrontGalleryPreview({
  locale,
  compact = false,
}: {
  locale: Locale
  compact?: boolean
}) {
  const [selectedThemeId, setSelectedThemeId] = useState<'store' | 'brand' | 'business' | 'minimal'>('store')
  const t = COPY[locale].beforeAfter
  const theme = STOREFRONT_THEMES.find((item) => item.id === selectedThemeId) ?? STOREFRONT_THEMES[0]

  const unitSuffix = locale === 'en' ? 'DZD' : locale === 'ar' ? 'دج' : 'DA'
  const numLocale = locale === 'fr' ? 'fr-FR' : 'en-US'
  const formattedPrice = `${new Intl.NumberFormat(numLocale).format(theme.priceNumber)} ${unitSuffix}`

  return (
    <div
      className={
        compact
          ? 'p-1 sm:p-2'
          : 'mt-8 rounded-[24px] bg-[#F4F9FF] border border-[#BBDEFB]/60 p-6 sm:p-8'
      }
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-heading text-xl font-bold text-[#001A3B]">
            {t.galleryTitle}
          </h3>
          <p className="text-sm text-[#475569] mt-1">{t.gallerySubtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {STOREFRONT_THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedThemeId(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedThemeId === item.id
                  ? 'bg-[#001A3B] text-white shadow-xs'
                  : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#0D7377]'
              }`}
            >
              {item.name[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Storefront Mock Preview Card */}
      <div
        key={theme.id}
        className="animate-theme-preview rounded-[20px] bg-white border border-[#E2E8F0] shadow-sm overflow-hidden max-w-2xl mx-auto"
      >
        <div
          className="px-5 py-3.5 text-white flex items-center justify-between text-xs"
          style={{ backgroundColor: theme.headerBg }}
        >
          <span className="font-bold font-mono">{t.storefrontSlug}</span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-medium">
            {theme.name[locale]}
          </span>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 flex flex-col items-center justify-center text-center">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-2.5"
              style={{ backgroundColor: theme.accentHex }}
            >
              <ShoppingBag className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-[#0F172A]">
              {theme.productTitle[locale]}
            </span>
          </div>

          <div className="sm:col-span-7 space-y-3">
            <div className="space-y-0.5">
              <div className="font-heading text-2xl font-extrabold text-[#001A3B] tabular-nums">
                {formattedPrice}
              </div>
              <p className="text-xs font-medium text-[#475569]">
                {theme.subtitle[locale]}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2 text-xs text-[#475569]">
              <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: theme.accentHex }} />
              <span>{t.wilayaLabel}</span>
            </div>

            <div
              className="w-full py-2.5 px-4 rounded-xl text-white text-xs font-bold text-center"
              style={{ backgroundColor: theme.accentHex }}
            >
              {t.orderCta}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SecurityShieldSvg() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="w-12 h-12 rounded-2xl bg-[#0D7377]/10 flex items-center justify-center flex-shrink-0">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`w-7 h-7 text-[#0D7377] animate-draw-shield ${visible ? 'is-visible' : ''}`}
      >
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12l2 2 4-4"
          stroke="#63A047"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export function QrCodeSvg({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-28 h-28 text-[#001428]"
      aria-label={ariaLabel}
      role="img"
    >
      <rect width="120" height="120" rx="10" fill="#FFFFFF" />
      {/* Top-left finder */}
      <rect x="10" y="10" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="19" y="19" width="14" height="14" rx="2" fill="currentColor" />
      {/* Top-right finder */}
      <rect x="78" y="10" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="87" y="19" width="14" height="14" rx="2" fill="currentColor" />
      {/* Bottom-left finder */}
      <rect x="10" y="78" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="19" y="87" width="14" height="14" rx="2" fill="currentColor" />
      {/* Matrix modules */}
      <rect x="52" y="12" width="6" height="6" fill="currentColor" />
      <rect x="64" y="12" width="6" height="6" fill="currentColor" />
      <rect x="52" y="24" width="6" height="12" fill="currentColor" />
      <rect x="64" y="30" width="6" height="6" fill="currentColor" />
      <rect x="12" y="52" width="12" height="6" fill="currentColor" />
      <rect x="30" y="52" width="6" height="12" fill="currentColor" />
      <rect x="12" y="64" width="6" height="6" fill="currentColor" />
      <rect x="82" y="52" width="12" height="6" fill="currentColor" />
      <rect x="100" y="52" width="10" height="12" fill="currentColor" />
      <rect x="82" y="64" width="10" height="10" fill="currentColor" />
      <rect x="52" y="82" width="6" height="12" fill="currentColor" />
      <rect x="64" y="82" width="12" height="6" fill="currentColor" />
      <rect x="82" y="82" width="12" height="12" fill="currentColor" />
      <rect x="100" y="82" width="10" height="6" fill="currentColor" />
      <rect x="64" y="100" width="18" height="8" fill="currentColor" />
      <rect x="94" y="100" width="14" height="8" fill="currentColor" />
      {/* Center Dinari emblem */}
      <rect x="47" y="47" width="26" height="26" rx="6" fill="#001428" />
      <path d="M55 54h6l-3 12h-6l3-12zm8 0h5l-3 12h-5l3-12z" fill="#FCCB1A" />
    </svg>
  )
}

export function HeroGoldUnderlineSvg() {
  return (
    <svg
      viewBox="0 0 320 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute left-0 -bottom-2 w-full h-3.5 text-[#FCCB1A] pointer-events-none"
    >
      <path
        d="M3 10.5C74 3.5 205 1.8 317 9.2"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function OutlyDarkComparisonPanel({ locale }: { locale: Locale }) {
  const dc = COPY[locale].darkComparison

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
      {/* Top Full-Width Bar Comparison Card */}
      <div className="sm:col-span-12 rounded-2xl bg-white/[0.06] border border-white/10 p-5">
        <p className="text-xs font-medium text-slate-300 mb-3">{dc.bar1Title}</p>
        <div className="space-y-2.5">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-[#10B981]">{dc.bar1LeftLabel}</span>
              <span className="font-mono text-white font-semibold">0%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#10B981] to-[#0D7377]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-400">{dc.bar1RightLabel}</span>
              <span className="font-mono text-slate-300">100%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-full rounded-full bg-[#FCCB1A]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Left Structured Comparison Card */}
      <div className="sm:col-span-7 rounded-2xl bg-white/[0.06] border border-white/10 p-5 flex flex-col justify-between">
        <p className="text-xs font-medium text-slate-300 mb-3">{dc.bar2Title}</p>
        <div className="space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-[#0D7377]/25 border border-[#0D7377]/40 text-white font-semibold">
            {dc.bar2LeftLabel}
          </div>
          <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-400">
            {dc.bar2RightLabel}
          </div>
        </div>
      </div>

      {/* Bottom-Right Hero Wilayas Metric Tile */}
      <div className="sm:col-span-5 rounded-2xl bg-white/[0.06] border border-white/10 p-5 flex flex-col justify-between">
        <span className="font-heading text-4xl sm:text-5xl font-semibold text-[#FCCB1A] tabular-nums tracking-tight">
          {dc.statNum}
        </span>
        <p className="text-xs text-slate-300 leading-relaxed mt-3">
          {dc.statLabel}
        </p>
      </div>
    </div>
  )
}
