'use client'

import React from 'react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'

export default function PrivacyPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].privacy

  return (
    <PageShell>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="site-container max-w-3xl py-16 sm:py-20 space-y-10">
        {t.sections.map((section) => (
          <div key={section.title}>
            <h2 className="font-heading text-xl font-semibold">{section.title}</h2>
            <p className="mt-2 text-muted">{section.text}</p>
          </div>
        ))}
      </section>
    </PageShell>
  )
}
