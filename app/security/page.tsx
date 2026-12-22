'use client'

import React from 'react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'
import { StatusBoard } from '@/components/StatusBoard'

export default function SecurityPage() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]

  return (
    <PageShell>
      <PageHero title={t.security.title} subtitle={t.security.subtitle} />
      <section className="site-container pt-16 sm:pt-20 grid gap-8 sm:grid-cols-2">
        {t.security.points.map((point) => (
          <div key={point.title}>
            <h2 className="font-heading text-xl font-semibold">{point.title}</h2>
            <p className="mt-2 text-muted max-w-md">{point.desc}</p>
          </div>
        ))}
      </section>
      <StatusBoard />
      <p className="site-container pb-16 text-sm text-muted">{t.footer.disclaimer}</p>
    </PageShell>
  )
}
