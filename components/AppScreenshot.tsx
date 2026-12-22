'use client'

import React from 'react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

export function AppScreenshot() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].value
  return (
    <figure className="mx-auto w-full max-w-[300px]">
      <div className="aspect-[547/840] overflow-hidden rounded-[2.25rem] border-[7px] border-ink shadow-[0_30px_60px_rgba(6,40,58,0.22)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/dinari-dashboard.png" alt={t.shotAlt} className="w-full h-full object-cover object-top" />
      </div>
      <figcaption className="mt-3 text-xs text-muted text-center">{t.shotCaption}</figcaption>
    </figure>
  )
}
