'use client'

import React from 'react'
import { Check, Clock, Hourglass } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

export function StatusBoard() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].status
  const columns = [
    { title: t.live, items: t.liveItems, Icon: Check, tone: 'text-teal', edge: 'border-teal' },
    { title: t.pending, items: t.pendingItems, Icon: Hourglass, tone: 'text-[#8A6300]', edge: 'border-gold' },
    { title: t.soon, items: t.soonItems, Icon: Clock, tone: 'text-muted', edge: 'border-line' },
  ]
  return (
    <section className="site-container py-16 sm:py-20">
      <h2 className="section-title">{t.title}</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {columns.map(({ title, items, Icon, tone, edge }) => (
          <div key={title} className={`border-t-4 ${edge} pt-4`}>
            <h3 className={`font-heading text-lg font-semibold ${tone}`}>{title}</h3>
            <ul className="mt-3 space-y-2.5">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Icon className={`w-4 h-4 mt-1 shrink-0 ${tone}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
