'use client'

import React, { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { ArrowLeft, Package, Search, ShieldCheck, AlertCircle, Truck } from 'lucide-react'
import type { Locale } from '@/lib/dinari-data'

const API_BASE = (process.env.NEXT_PUBLIC_DINARI_API_URL || '').replace(/\/$/, '')

interface TrackResult {
  status?: string
  status_display?: string
  tracking_number?: string
  delivery_partner?: string
}

const TRACK_COPY: Record<
  Locale,
  {
    backHome: string
    title: string
    subtitle: string
    refLabel: string
    refPlaceholder: string
    phoneLabel: string
    phonePlaceholder: string
    submitIdle: string
    submitLoading: string
    missingErr: string
    unavailableErr: string
    notFoundErr: string
    networkErr: string
    statusLabel: string
    trackingLabel: string
    trackingPending: string
    carrierLabel: string
    carrierFallback: string
    shieldNote: string
    suspenseFallback: string
  }
> = {
  en: {
    backHome: 'Back to home',
    title: 'Track your Dinari parcel',
    subtitle:
      'Enter your order reference and phone number to view live delivery progress across all 58 wilayas.',
    refLabel: 'Order Reference',
    refPlaceholder: 'e.g. CMD-123456',
    phoneLabel: 'Phone Number',
    phonePlaceholder: 'e.g. 0550 00 00 00',
    submitIdle: 'Check order status',
    submitLoading: 'Checking status...',
    missingErr: 'Please enter both your order reference and phone number.',
    unavailableErr:
      'Live tracking is available when the Dinari order service is connected. Please verify your reference or reach out to contact@dinari.dz.',
    notFoundErr: 'No matching order was found with those details.',
    networkErr:
      'Unable to reach the tracking service right now. Please try again or email contact@dinari.dz.',
    statusLabel: 'Order status',
    trackingLabel: 'Tracking ID',
    trackingPending: 'In preparation',
    carrierLabel: 'Carrier',
    carrierFallback: 'Dinari Logistics Network',
    shieldNote:
      'Dhamen Escrow Protection: your payment stays safely held until you confirm parcel delivery.',
    suspenseFallback: 'Loading order tracker...',
  },
  fr: {
    backHome: 'Retour à l’accueil',
    title: 'Suivre mon colis',
    subtitle:
      'Entrez votre numéro de commande et votre numéro de téléphone pour consulter l’avancée de votre livraison.',
    refLabel: 'Numéro de commande',
    refPlaceholder: 'Ex. CMD-123456',
    phoneLabel: 'Numéro de téléphone',
    phonePlaceholder: 'Ex. 0550 00 00 00',
    submitIdle: 'Vérifier ma commande',
    submitLoading: 'Recherche en cours...',
    missingErr: 'Veuillez saisir votre numéro de commande et votre numéro de téléphone.',
    unavailableErr:
      'Service de suivi en direct disponible lorsque le serveur Dinari est connecté. Vérifiez votre référence ou contactez contact@dinari.dz.',
    notFoundErr: 'Aucune commande trouvée avec ces informations.',
    networkErr:
      'Impossible de joindre le serveur de suivi pour le moment. Réessayez ou contactez contact@dinari.dz.',
    statusLabel: 'Statut',
    trackingLabel: 'Numéro de suivi',
    trackingPending: 'En préparation',
    carrierLabel: 'Transporteur',
    carrierFallback: 'Réseau Dinari',
    shieldNote:
      'Protection Dhamen : votre paiement reste en lieu sûr jusqu’à votre confirmation de réception.',
    suspenseFallback: 'Chargement du suivi...',
  },
  ar: {
    backHome: 'العودة إلى الرئيسية',
    title: 'تتبّع طردك على ديناري',
    subtitle:
      'أدخل رقم الطلب ورقم هاتفك لمتابعة حالة الشحن والتوصيل عبر 58 ولاية لحظة بلحظة.',
    refLabel: 'رقم الطلب',
    refPlaceholder: 'مثال: CMD-123456',
    phoneLabel: 'رقم الهاتف',
    phonePlaceholder: 'مثال: 0550 00 00 00',
    submitIdle: 'التحقق من الطلب',
    submitLoading: 'جارٍ البحث...',
    missingErr: 'يرجى إدخال رقم الطلب ورقم الهاتف.',
    unavailableErr:
      'خدمة التتبع المباشر تتطلب اتصال خادم ديناري. تحقق من المرجع أو تواصل عبر contact@dinari.dz.',
    notFoundErr: 'لم يتم العثور على أي طلب بهذه البيانات.',
    networkErr:
      'تعذر الاتصال بخادم التتبع حالياً. أعد المحاولة أو تواصل عبر contact@dinari.dz.',
    statusLabel: 'حالة الطلب',
    trackingLabel: 'رقم التتبع',
    trackingPending: 'قيد التحضير',
    carrierLabel: 'شركة التوصيل',
    carrierFallback: 'شبكة توصيل ديناري',
    shieldNote:
      'حماية ضامن: أموالك تبقى محفوظة بأمان حتى تؤكد استلام الطرد بنفسك.',
    suspenseFallback: 'جارٍ تحميل صفحة التتبع...',
  },
}

function TrackPageInner() {
  const searchParams = useSearchParams()
  const initialLang = searchParams.get('lang')
  const [locale, setLocale] = useState<Locale>(
    initialLang === 'fr' || initialLang === 'ar' ? initialLang : 'en'
  )
  const [reference, setReference] = useState(searchParams.get('reference') || '')
  const [phone, setPhone] = useState(searchParams.get('phone') || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<TrackResult | null>(null)

  const t = TRACK_COPY[locale]
  const isRtl = locale === 'ar'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [locale, isRtl])

  const runLookup = async (refVal: string, phoneVal: string) => {
    const r = refVal.trim()
    const p = phoneVal.trim()
    setError(null)
    setResult(null)
    if (!r || !p) {
      setError(t.missingErr)
      return
    }
    setLoading(true)
    try {
      const endpoint = `${API_BASE}/api/v1/storefront/checkout/track-order/?reference=${encodeURIComponent(r)}&phone=${encodeURIComponent(p)}`
      const res = await fetch(endpoint)
      const contentType = res.headers.get('content-type') || ''
      if (!contentType.includes('application/json')) {
        setError(t.unavailableErr)
        return
      }
      const data = (await res.json()) as (TrackResult & { detail?: string }) | null
      if (!res.ok) {
        setError(data?.detail || t.notFoundErr)
        return
      }
      setResult(data)
    } catch {
      setError(t.networkErr)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const initialRef = searchParams.get('reference')
    const initialPhone = searchParams.get('phone')
    if (initialRef && initialPhone) {
      runLookup(initialRef, initialPhone)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-[#F4F9FF] text-[#0F172A] flex flex-col">
      <header className="bg-[#001428] text-white border-b border-white/10">
        <div className="site-container h-16 flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5 shrink-0">
            <div className="relative w-8 h-8">
              <Image
                src="/images/dinari-logo.png"
                alt="Dinari"
                fill
                sizes="32px"
                className="object-contain"
              />
            </div>
            <span className="font-heading text-lg font-extrabold">Dinari</span>
          </Link>

          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center p-0.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold"
              role="group"
              aria-label="Language switcher"
            >
              {(['en', 'fr', 'ar'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`px-2 py-1 rounded-lg transition-colors ${
                    locale === code
                      ? 'bg-[#FCCB1A] text-[#001428]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {code === 'ar' ? 'عربي' : code.toUpperCase()}
                </button>
              ))}
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{t.backHome}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 py-12 sm:py-20">
        <div className="site-container max-w-md">
          <div className="bg-white rounded-[24px] border border-[#E2E8F0] shadow-[0_12px_36px_rgba(0,26,59,0.06)] p-6 sm:p-8">
            <div className="w-12 h-12 rounded-2xl bg-[#0D7377]/10 text-[#0D7377] flex items-center justify-center mb-5">
              <Package className="w-6 h-6" />
            </div>

            <h1 className="font-heading text-2xl font-extrabold text-[#001A3B] mb-2">
              {t.title}
            </h1>
            <p className="text-sm text-[#475569] mb-6 leading-relaxed">
              {t.subtitle}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                runLookup(reference, phone)
              }}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="track-ref"
                  className="block text-xs font-bold text-[#0F172A] mb-1.5"
                >
                  {t.refLabel}
                </label>
                <input
                  id="track-ref"
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder={t.refPlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="track-phone"
                  className="block text-xs font-bold text-[#0F172A] mb-1.5"
                >
                  {t.phoneLabel}
                </label>
                <input
                  id="track-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-5 rounded-xl bg-[#0D7377] text-white font-bold text-sm hover:bg-[#0A595C] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Search className="w-4 h-4" />
                <span>{loading ? t.submitLoading : t.submitIdle}</span>
              </button>
            </form>

            {error && (
              <div className="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <div className="mt-5 p-4 rounded-2xl bg-[#F4F9FF] border border-[#BBDEFB] space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <span className="text-xs text-[#475569]">{t.statusLabel}</span>
                  <span className="font-bold text-[#001A3B]">
                    {result.status_display || result.status}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <span className="text-xs text-[#475569]">{t.trackingLabel}</span>
                  <span className="font-bold text-[#0D7377]">
                    {result.tracking_number || t.trackingPending}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#475569]">{t.carrierLabel}</span>
                  <span className="font-semibold text-[#0F172A] inline-flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#0D7377]" />
                    <span>{result.delivery_partner || t.carrierFallback}</span>
                  </span>
                </div>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-start gap-2.5 text-xs text-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#63A047] flex-shrink-0 mt-0.5" />
              <span>{t.shieldNote}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F9FF] flex items-center justify-center text-sm text-[#475569]">
          Loading order tracker...
        </div>
      }
    >
      <TrackPageInner />
    </Suspense>
  )
}
