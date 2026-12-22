'use client'

import React from 'react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'
import { ContactForm } from '@/components/ContactForm'

export default function PrivacyPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].privacy

  return (
    <PageShell>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="site-container max-w-3xl py-12 sm:py-20 space-y-8">
        <p className="text-sm text-muted">{t.updated}</p>
        {t.sections.map((section) => (
          <div key={section.title}>
            <h2 className="font-heading text-xl font-semibold">{section.title}</h2>
            <p className="mt-2 text-muted">{section.text}</p>
          </div>
        ))}
        <div id="rights" className="scroll-mt-24 rounded-3xl bg-mist p-5 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold">{t.formTitle}</h2>
          <p className="mt-2 mb-6 text-muted">{t.formIntro}</p>
          <ContactForm rights />
        </div>
      </section>
    </PageShell>
  )
}
