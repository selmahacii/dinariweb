'use client'

import React, { useState } from 'react'
import { PRICING_TIERS, type Locale, type PlanId } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'

function formatCurrency(n: number, locale: Locale) {
  const unit = locale === 'en' ? 'DZD' : locale === 'ar' ? 'دج' : 'DA'
  const numLocale = locale === 'fr' ? 'fr-FR' : 'en-US'
  return `${new Intl.NumberFormat(numLocale).format(Math.round(n))} ${unit}`
}

function formatPercent(rate: number, locale: Locale) {
  return locale === 'en' ? `${rate}%` : `${rate.toString().replace('.', ',')} %`
}

const QUICK_SCENARIOS = [
  { price: 2000, shipping: 600 },
  { price: 6800, shipping: 700 },
  { price: 15000, shipping: 800 },
]

export function CommissionSimulator({
  locale,
  selectedPlan,
  onSelectPlan,
}: {
  locale: Locale
  selectedPlan: PlanId
  onSelectPlan: (id: PlanId) => void
}) {
  const [productPrice, setProductPrice] = useState(2000)
  const [shippingFee, setShippingFee] = useState(600)

  const t = COPY[locale].pricingSection
  const activeTier =
    PRICING_TIERS.find((tier) => tier.id === selectedPlan) ?? PRICING_TIERS[0]

  const totalBuyerPays = productPrice + shippingFee
  const dinariCommission = Math.round((productPrice * activeTier.ratePercent) / 100)
  const sellerPocket = productPrice - dinariCommission

  const safeTotal = Math.max(totalBuyerPays, 1)
  const sellerRatio = sellerPocket / safeTotal
  const shippingRatio = shippingFee / safeTotal
  const feeRatio = dinariCommission / safeTotal

  return (
    <div className="rounded-[24px] bg-white border border-[#E2E8F0] shadow-[0_14px_45px_rgba(0,20,40,0.06)] p-6 sm:p-8 mb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 mb-6 border-b border-[#E2E8F0]">
        <div>
          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#001A3B]">
            {t.simTitle}
          </h3>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-xs font-semibold text-[#64748B]">{t.presetsLabel}</span>
            {QUICK_SCENARIOS.map((preset) => {
              const isSelected =
                productPrice === preset.price && shippingFee === preset.shipping
              return (
                <button
                  key={preset.price}
                  type="button"
                  onClick={() => {
                    setProductPrice(preset.price)
                    setShippingFee(preset.shipping)
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#001A3B] text-white'
                      : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:border-[#0D7377]'
                  }`}
                >
                  {formatCurrency(preset.price, locale)} + {formatCurrency(preset.shipping, locale)}
                </button>
              )
            })}
          </div>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FCCB1A] text-[#001428] text-xs font-extrabold self-start">
          {t.neverTaxedNote}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Controls */}
        <div className="lg:col-span-6 space-y-6">
          {/* Slider 1: Product price */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="sim-product-price"
                className="text-sm font-bold text-[#0F172A]"
              >
                {t.productPriceLabel}
              </label>
              <span className="font-heading text-lg font-extrabold text-[#001A3B] tabular-nums">
                {formatCurrency(productPrice, locale)}
              </span>
            </div>
            <input
              id="sim-product-price"
              type="range"
              min={500}
              max={50000}
              step={100}
              value={productPrice}
              onChange={(e) => setProductPrice(Number(e.target.value))}
              className="w-full dinari-range"
            />
            <div className="flex justify-between text-[11px] text-[#64748B] mt-1 tabular-nums">
              <span>{formatCurrency(500, locale)}</span>
              <span>{formatCurrency(25000, locale)}</span>
              <span>{formatCurrency(50000, locale)}</span>
            </div>
          </div>

          {/* Slider 2: Courier fee */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="sim-shipping-fee"
                className="text-sm font-bold text-[#0F172A]"
              >
                {t.shippingFeeLabel}
              </label>
              <span className="font-heading text-lg font-extrabold text-[#001A3B] tabular-nums">
                {formatCurrency(shippingFee, locale)}
              </span>
            </div>
            <input
              id="sim-shipping-fee"
              type="range"
              min={0}
              max={2000}
              step={50}
              value={shippingFee}
              onChange={(e) => setShippingFee(Number(e.target.value))}
              className="w-full dinari-range"
            />
            <div className="flex justify-between text-[11px] text-[#64748B] mt-1 tabular-nums">
              <span>{formatCurrency(0, locale)}</span>
              <span>{formatCurrency(1000, locale)}</span>
              <span>{formatCurrency(2000, locale)}</span>
            </div>
          </div>

          {/* Plan Selector */}
          <div>
            <p className="text-sm font-bold text-[#0F172A] mb-2.5">
              {t.choosePlanLabel}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PRICING_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onSelectPlan(tier.id)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                    selectedPlan === tier.id
                      ? 'bg-[#001A3B] text-white border-[#001A3B] shadow-xs'
                      : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#0D7377]'
                  }`}
                >
                  <div>{tier.name}</div>
                  <div
                    className={`text-[11px] mt-0.5 ${
                      selectedPlan === tier.id ? 'text-[#FCCB1A]' : 'text-[#0D7377]'
                    }`}
                  >
                    {formatPercent(tier.ratePercent, locale)}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live Output */}
        <div className="lg:col-span-6 rounded-[20px] bg-[#F4F9FF] border border-[#BBDEFB]/70 p-5 sm:p-6 space-y-4">
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#475569]">{t.clientPaysLabel}</span>
              <span className="font-bold text-[#0F172A] tabular-nums">
                {formatCurrency(totalBuyerPays, locale)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#475569]">{t.deliveryPartLabel}</span>
              <span className="font-bold text-[#0D7377] tabular-nums">
                {formatCurrency(shippingFee, locale)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#475569]">
                {t.dinariFeeLabel} ({activeTier.name})
              </span>
              <span className="font-bold text-[#0F172A] tabular-nums">
                {formatCurrency(dinariCommission, locale)}
              </span>
            </div>
          </div>

          {/* Big Highlight: Seller Pocket */}
          <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-[#001A3B]">
              {t.inYourPocketLabel}
            </span>
            <span className="font-heading text-2xl sm:text-3xl font-extrabold text-[#059669] tabular-nums">
              {formatCurrency(sellerPocket, locale)}
            </span>
          </div>

          {/* 3-segment smooth scaleX bar */}
          <div>
            <div className="h-3 w-full rounded-full bg-[#E2E8F0] overflow-hidden flex">
              <div
                className="h-full bg-[#10B981] origin-left transition-transform duration-200"
                style={{ width: '100%', transform: `scaleX(${sellerRatio})`, maxWidth: `${sellerRatio * 100}%` }}
                title={t.inYourPocketLabel}
              />
              <div
                className="h-full bg-[#0D7377] origin-left transition-transform duration-200"
                style={{ width: `${shippingRatio * 100}%` }}
                title={t.deliveryPartLabel}
              />
              {feeRatio > 0 && (
                <div
                  className="h-full bg-[#FCCB1A] origin-left transition-transform duration-200"
                  style={{ width: `${feeRatio * 100}%` }}
                  title={t.dinariFeeLabel}
                />
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#475569] mt-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span>{t.inYourPocketLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D7377]" />
                <span>{t.deliveryPartLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FCCB1A]" />
                <span>{t.dinariFeeLabel}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
