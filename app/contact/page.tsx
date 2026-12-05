'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { useSiteLocale } from '@/components/LocaleProvider'
import { SiteNavbar, SiteFooter } from '@/components/SiteChrome'
import { ContactFormSection } from '@/components/ContactAndTrack'
import type { Locale } from '@/lib/dinari-data'

const CONTACT_HEADER: Record<
  Locale,
  { eyebrow: string; title: string; subtitle: string; location: string; quickTrack: string }
> = {
  en: {
    eyebrow: 'GET STARTED',
    title: 'Talk to our Algiers onboarding team.',
    subtitle: 'Have questions about Dhamen protection, launching a merchant store, or integrating delivery across 58 wilayas?',
    location: 'Algiers, Algeria',
    quickTrack: 'Looking for an existing order? Track your parcel',
  },
  fr: {
    eyebrow: 'COMMENCER',
    title: 'Parlez à notre équipe à Alger.',
    subtitle: 'Des questions sur la protection Dhamen, la création de votre vitrine ou la livraison sur 58 wilayas ?',
    location: 'Alger, Algérie',
    quickTrack: 'Vous cherchez une commande existante ? Suivre un colis',
  },
  ar: {
    eyebrow: 'ابدأ الآن',
    title: 'تواصل مع فريقنا في الجزائر العاصمة.',
    subtitle: 'هل لديك استفسار حول حماية ضامن، إطلاق متجرك الإلكتروني، أو التوصيل عبر 58 ولاية؟',
    location: 'الجزائر العاصمة، الجزائر',
    quickTrack: 'تبحث عن طلب حالي؟ تتبع طردك',
  },
}

export default function ContactPage() {
  const { locale, isRtl } = useSiteLocale()
  const t = CONTACT_HEADER[locale]

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen dinari-outly-mesh flex flex-col">
      <SiteNavbar />
      <main className="flex-1 pt-28 sm:pt-36 pb-16 space-y-10">
        <section className="site-container max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D7377]">{t.eyebrow}</span>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#001A3B] mt-2 mb-4">
            {t.title}
          </h1>
          <p className="text-base text-[#475569] mb-6">{t.subtitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#475569]">
            <a href="mailto:contact@dinarimob.dz" className="inline-flex items-center gap-1.5 hover:text-[#001A3B]">
              <Mail className="w-3.5 h-3.5 text-[#0D7377]" />
              <span>contact@dinarimob.dz</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0D7377]" />
              <span>{t.location}</span>
            </span>
            <Link href="/track" className="inline-flex items-center gap-1 text-[#0D7377] font-semibold hover:underline">
              <span>{t.quickTrack}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </section>

        <ContactFormSection locale={locale} />
      </main>
      <SiteFooter />
    </div>
  )
}
