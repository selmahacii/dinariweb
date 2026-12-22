'use client'

import React from 'react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

export const INSTAGRAM_URL = 'https://www.instagram.com/dinari.dzz/'
export const LINKEDIN_URL = 'https://www.linkedin.com/company/dinaridz/'
export const WHATSAPP_URL = 'https://wa.me/213794461481'

export function SocialLinks({ className = '' }: { className?: string }) {
  const { locale } = useSiteLocale()
  const t = COPY[locale].social
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl border border-current/30 font-medium hover:border-current">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
        </svg>
        {t.instagram}
      </a>
      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl border border-current/30 font-medium hover:border-current">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.55 4.76 5.87V21h-4v-5.1c0-1.22-.02-2.78-1.75-2.78s-2.02 1.3-2.02 2.69V21h-4V9.75Z" />
        </svg>
        {t.linkedin}
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl border border-current/30 font-medium hover:border-current">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21l1.7-5.1a8.5 8.5 0 1 1 3.4 3.4L3 21Z" />
          <path d="M9 8.6c-.5 2.7 3.700 6.900 6.400 6.400l.8-1.5-2.2-1.1-.9.9c-1-.4-2-1.400-2.400-2.400l.9-.9-1.1-2.2-1.5.8Z" />
        </svg>
        WhatsApp
      </a>
    </div>
  )
}
