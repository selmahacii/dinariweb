'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, Loader2, Package, Search } from 'lucide-react'
import { WILAYAS, type Locale } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'

export function QuickTrackSection({ locale }: { locale: Locale }) {
  const router = useRouter()
  const [refVal, setRefVal] = useState('')
  const [phoneVal, setPhoneVal] = useState('')
  const t = COPY[locale].trackSection

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (refVal.trim()) params.set('reference', refVal.trim())
    if (phoneVal.trim()) params.set('phone', phoneVal.trim())
    const query = params.toString()
    router.push(query ? `/track?${query}` : '/track')
  }

  return (
    <section className="py-6 sm:py-8">
      <div className="site-container max-w-4xl">
        <div className="rounded-[2rem] bg-white/90 border border-[#E2E8F0] shadow-[0_12px_36px_rgba(0,20,40,0.05)] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-2">
                <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#0D7377]/10 text-[#0D7377]">
                  <Package className="w-4 h-4" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#10B981]">
                    <span className="absolute inset-0 rounded-full bg-[#10B981] animate-pulse-halo" />
                  </span>
                </div>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#001A3B]">
                  {t.title}
                </h2>
              </div>
              <p className="text-sm text-[#475569]">{t.subtitle}</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3"
          >
            <input
              type="text"
              value={refVal}
              onChange={(e) => setRefVal(e.target.value)}
              placeholder={t.refPlaceholder}
              aria-label={t.refPlaceholder}
              className="sm:col-span-4 px-4 py-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
            />
            <input
              type="tel"
              value={phoneVal}
              onChange={(e) => setPhoneVal(e.target.value)}
              placeholder={t.phonePlaceholder}
              aria-label={t.phonePlaceholder}
              className="sm:col-span-4 px-4 py-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="sm:col-span-4 py-3.5 px-5 rounded-xl bg-[#0D7377] text-white font-bold text-sm hover:bg-[#0A595C] transition-colors flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>{t.submitLabel}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export function ContactFormSection({ locale }: { locale: Locale }) {
  const t = COPY[locale].contactSection
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [wilaya, setWilaya] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // Honeypot field
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    if (!name.trim() || !phone.trim() || !wilaya) {
      setErrorMsg(t.validationMissing)
      return
    }
    if (!consent) {
      setErrorMsg(t.validationConsent)
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          wilaya: Number(wilaya),
          message,
          consent,
          website,
        }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string } | null
      if (!res.ok) {
        setErrorMsg(data?.error || t.networkError)
        return
      }
      setSubmitted(true)
    } catch {
      setErrorMsg(t.networkError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-8 sm:py-10">
      <div className="site-container max-w-3xl">
        <div className="rounded-[2rem] bg-white/90 border border-[#E2E8F0] shadow-[0_14px_40px_rgba(0,20,40,0.05)] p-6 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#001A3B] mb-2">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">{t.subtitle}</p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/40 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#10B981] text-[#001428] mx-auto flex items-center justify-center">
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
              <p className="font-heading text-lg font-extrabold text-[#065F46]">
                {t.successMsg}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Invisible anti-spam honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">{t.honeypotLabel}</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    {t.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0550 00 00 00"
                    className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-wilaya"
                  className="block text-xs font-bold text-[#0F172A] mb-1.5"
                >
                  {t.wilayaLabel}
                </label>
                <select
                  id="contact-wilaya"
                  required
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
                >
                  <option value="">{t.wilayaPlaceholder}</option>
                  {WILAYAS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {String(w.id).padStart(2, '0')} —{' '}
                      {locale === 'ar' ? w.arName : w.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#0F172A] mb-1.5"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:border-[#0D7377] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#0D7377] rounded"
                />
                <span>{t.consentLabel}</span>
              </label>

              {errorMsg && (
                <p className="text-xs font-semibold text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0D7377] text-white font-bold text-sm hover:bg-[#0A595C] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.sendingBtn}</span>
                  </>
                ) : (
                  <span>{t.submitBtn}</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
