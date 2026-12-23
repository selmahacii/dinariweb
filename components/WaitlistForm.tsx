'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { WILAYAS } from '@/lib/dinari-data'
import { PRIVACY_VERSION } from '@/lib/privacy'
import { COPY } from '@/lib/dinari-i18n'
import { WAITLIST_PROFILES, isAlgerianMobile } from '@/lib/waitlist'
import { useSiteLocale } from '@/components/LocaleProvider'

export const WAITLIST_COPY = {
  fr: {
    title: 'Prenez votre place sur la liste d’attente',
    subtitle: 'L’application Dinari ouvre par étapes. Laissez votre numéro, nous vous prévenons.',
    name: 'Nom ou nom de la boutique', phone: 'Numéro de téléphone', wilaya: 'Wilaya', choose: 'Choisir',
    profile: 'Vous êtes', profiles: ['Vendeur', 'Acheteur', 'Les deux'],
    activity: 'Que vendez-vous ? (facultatif)', instagram: 'Compte Instagram (facultatif)',
    send: 'Rejoindre la liste', sending: 'Envoi', done: 'C’est noté. Vous êtes sur la liste.',
    badPhone: 'Entrez un numéro mobile algérien (05, 06 ou 07).',
    failed: 'L’inscription en ligne est momentanément indisponible. Envoyez-la par WhatsApp, elle est déjà remplie.', whatsapp: 'Envoyer par WhatsApp', note: 'Gratuit. Aucun paiement demandé.',
  },
  ar: {
    title: 'احجز مكانك في قائمة الانتظار',
    subtitle: 'تطبيق ديناري يفتح على مراحل. اترك رقمك وسنخبرك.',
    name: 'الاسم أو اسم المتجر', phone: 'رقم الهاتف', wilaya: 'الولاية', choose: 'اختر',
    profile: 'أنت', profiles: ['بائع', 'مشترٍ', 'كلاهما'],
    activity: 'ماذا تبيع؟ (اختياري)', instagram: 'حساب إنستغرام (اختياري)',
    send: 'انضم إلى القائمة', sending: 'جارٍ الإرسال', done: 'تم. أنت الآن في القائمة.',
    badPhone: 'أدخل رقم هاتف محمول جزائري (05 أو 06 أو 07).',
    failed: 'التسجيل عبر الموقع غير متاح مؤقتا. أرسله عبر واتساب، وهو معبأ مسبقا.', whatsapp: 'أرسل عبر واتساب', note: 'مجانا. لا يُطلب أي دفع.',
  },
  en: {
    title: 'Take your place on the waiting list',
    subtitle: 'The Dinari app opens in stages. Leave your number and we will tell you.',
    name: 'Your name or store name', phone: 'Phone number', wilaya: 'Wilaya', choose: 'Choose',
    profile: 'You are', profiles: ['A seller', 'A buyer', 'Both'],
    activity: 'What do you sell? (optional)', instagram: 'Instagram account (optional)',
    send: 'Join the list', sending: 'Sending', done: 'Done. You are on the list.',
    badPhone: 'Enter an Algerian mobile number (05, 06 or 07).',
    failed: 'Online signup is unavailable for the moment. Send it by WhatsApp, already filled in.', whatsapp: 'Send by WhatsApp', note: 'Free. No payment asked.',
  },
} as const

const field = 'w-full px-4 py-3 rounded-xl border border-line bg-white text-base focus:border-teal transition-colors'
const label = 'block text-sm font-medium text-ink mb-1.5'

export function WaitlistForm() {
  const { locale } = useSiteLocale()
  const t = WAITLIST_COPY[locale]
  const contact = COPY[locale].contact
  const [form, setForm] = useState({ name: '', phone: '', wilaya: '', profile: 'vendeur', activity: '', instagram: '', website: '' })
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState<string | null>(null)

  const [whatsapp, setWhatsapp] = useState('')
  const bind = (key: keyof typeof form) => ({
    id: `wl-${key}`,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [key]: e.target.value }),
  })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.name.trim() || !form.wilaya) return setError(contact.validationMissing)
    if (!isAlgerianMobile(form.phone)) return setError(t.badPhone)
    if (!consent) return setError(contact.validationConsent)
    setState('sending')
    setWhatsapp('')
    // the link in bio and stories carry ?src=... so each request says where it came from
    const source = new URLSearchParams(window.location.search).get('src') || 'site'
    // nothing may be lost: if the request cannot be recorded, offer it prefilled on WhatsApp
    const fail = () => {
      setState('idle')
      setError(t.failed)
      setWhatsapp(`https://wa.me/213794461481?text=${encodeURIComponent(
        `Liste d’attente Dinari\n${form.name}\n${form.phone}\nWilaya ${form.wilaya}\n${form.profile}\n${form.activity}\n${form.instagram}`,
      )}`)
    }
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, wilaya: Number(form.wilaya), consent, source }),
      })
      const sent =
        res.ok ||
        (res.status !== 400 &&
          (
            await fetch('/__forms.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams({
                'form-name': 'waitlist', ...form, source,
                consentAt: new Date().toISOString(), policy: PRIVACY_VERSION,
              }).toString(),
            })
          ).ok)
      if (!sent) return fail()
      setState('done')
    } catch {
      fail()
    }
  }

  if (state === 'done') {
    return <p role="status" className="rounded-2xl border border-teal/40 bg-teal/10 p-6 text-center text-lg font-bold text-ink">{t.done}</p>
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="sr-only" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" {...bind('website')} />
      </div>
      <div>
        <label htmlFor="wl-name" className={label}>{t.name}</label>
        <input type="text" autoComplete="name" required className={field} {...bind('name')} />
      </div>
      <div>
        <label htmlFor="wl-phone" className={label}>{t.phone}</label>
        <input type="tel" inputMode="tel" autoComplete="tel" required dir="ltr" placeholder="0550 00 00 00" className={field} {...bind('phone')} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="wl-wilaya" className={label}>{t.wilaya}</label>
          <select required className={field} {...bind('wilaya')}>
            <option value="">{t.choose}</option>
            {WILAYAS.map((w) => (
              <option key={w.id} value={w.id}>{String(w.id).padStart(2, '0')} - {locale === 'ar' ? w.arName : w.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="wl-profile" className={label}>{t.profile}</label>
          <select className={field} {...bind('profile')}>
            {WAITLIST_PROFILES.map((p, i) => <option key={p} value={p}>{t.profiles[i]}</option>)}
          </select>
        </div>
      </div>
      {form.profile !== 'acheteur' && (
        <div>
          <label htmlFor="wl-activity" className={label}>{t.activity}</label>
          <input type="text" className={field} {...bind('activity')} />
        </div>
      )}
      <div>
        <label htmlFor="wl-instagram" className={label}>{t.instagram}</label>
        <input type="text" dir="ltr" className={field} {...bind('instagram')} />
      </div>
      <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer select-none">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 w-4 h-4 accent-teal rounded" />
        <span>
          {contact.consentLabel}{' '}
          <Link href="/privacy" className="text-teal underline underline-offset-2">{COPY[locale].trust.privacyLink}</Link>
        </span>
      </label>
      {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="block w-full py-4 rounded-xl border-2 border-teal text-teal font-bold text-center">{t.whatsapp}</a>
      )}
      <button type="submit" disabled={state === 'sending'} className="w-full py-4 rounded-xl bg-teal text-white font-bold hover:bg-ink transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
        {state === 'sending' && <Loader2 className="w-4 h-4 animate-spin" />}
        {state === 'sending' ? t.sending : t.send}
      </button>
      <p className="text-center text-xs text-muted">{t.note}</p>
    </form>
  )
}
