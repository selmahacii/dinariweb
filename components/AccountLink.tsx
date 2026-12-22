'use client'

import React from 'react'
import Link from 'next/link'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { WAITLIST_COPY } from '@/components/WaitlistForm'

const WEB_APP_URL = process.env.NEXT_PUBLIC_DINARI_WEB_URL?.trim()

export function AccountLink({ className }: { className: string }) {
  const { locale } = useSiteLocale()
  return (
    <Link href={WEB_APP_URL || '/attente'} className={className}>
      {WEB_APP_URL ? COPY[locale].nav.cta : WAITLIST_COPY[locale].send}
    </Link>
  )
}
