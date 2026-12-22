'use client'

import React from 'react'
import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'
import { ContactForm } from '@/components/ContactForm'
import { SocialLinks } from '@/components/SocialLinks'

export default function ContactPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]

  return (
    <PageShell>
      <PageHero title={t.contact.title} subtitle={t.contact.subtitle} />
      <section className="site-container max-w-2xl py-12 sm:py-16">
        <ContactForm />
        <Link href="/privacy" className="mt-4 inline-block text-sm text-teal underline underline-offset-4">{t.trust.privacyLink}</Link>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a href="mailto:contact@dinarimob.dz" className="inline-flex items-center gap-2 font-medium">
            <Mail className="w-4 h-4 text-teal" />
            contact@dinarimob.dz
          </a>
          <span className="inline-flex items-center gap-2 text-muted">
            <MapPin className="w-4 h-4 text-teal" />
            {t.footer.address}
          </span>
          <Link href="/track" className="font-semibold text-teal underline underline-offset-4">{t.nav.track}</Link>
        </div>
        <SocialLinks className="mt-6 text-ink" />
      </section>
    </PageShell>
  )
}
