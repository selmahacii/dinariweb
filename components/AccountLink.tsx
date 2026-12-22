'use client'

import React from 'react'
import Link from 'next/link'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

const WEB_APP_URL = process.env.NEXT_PUBLIC_DINARI_WEB_URL?.trim()

export function AccountLink({ className }: { className: string }) {
  const { locale } = useSiteLocale()
  return (
    <Link href={WEB_APP_URL || '/contact'} className={className}>
      {COPY[locale].nav.cta}
    </Link>
  )
}
