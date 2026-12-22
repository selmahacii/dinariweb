'use client'

import React from 'react'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PageShell, PageHero } from '@/components/PageShell'
import { WaitlistForm, WAITLIST_COPY } from '@/components/WaitlistForm'

export default function WaitlistPage() {
  const { locale } = useSiteLocale()
  const t = WAITLIST_COPY[locale]
  return (
    <PageShell>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="site-container max-w-xl py-10 sm:py-14">
        <WaitlistForm />
      </section>
    </PageShell>
  )
}
