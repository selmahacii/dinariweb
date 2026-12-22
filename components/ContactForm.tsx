'use client'

import React, { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { WILAYAS } from '@/lib/dinari-data'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

export function ContactForm() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].contact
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
      // 400 means the input was refused; anything else falls back to Netlify Forms
      const sent =
        res.ok ||
        (res.status !== 400 &&
          (
            await fetch('/__forms.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams({
                'form-name': 'contact',
                name,
                phone,
                wilaya,
                message,
                website,
              }).toString(),
            })
          ).ok)
      if (!sent) {
        setErrorMsg(t.sendError)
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
        <div>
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
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-line bg-white text-sm focus:border-teal focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    {t.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0550 00 00 00"
                    className="w-full px-4 py-3 rounded-xl border border-line bg-white text-sm focus:border-teal focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-wilaya"
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  {t.wilayaLabel}
                </label>
                <select
                  id="contact-wilaya"
                  required
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-line bg-white text-sm focus:border-teal focus:bg-white transition-colors"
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
                  className="block text-sm font-medium text-ink mb-1.5"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-line bg-white text-sm focus:border-teal focus:bg-white transition-colors"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-teal rounded"
                />
                <span>{t.consentLabel}</span>
              </label>

              {errorMsg && (
                <p role="alert" className="text-sm font-medium text-red-700">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 rounded-xl bg-teal text-white font-bold text-sm hover:bg-ink transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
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
  )
}
