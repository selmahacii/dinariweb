'use client'

import React from 'react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

const GROUPS: [string, string][][] = [
  [
    ['cib-edahabia', 'CIB, Edahabia'],
    ['bna', 'BNA'],
    ['badr', 'BADR'],
    ['bdl', 'BDL'],
    ['cnep', 'CNEP Banque'],
    ['citibank', 'Citibank'],
  ],
  [
    ['sonelgaz', 'Sonelgaz'],
    ['ade', 'ADE'],
    ['algerie-telecom', 'Algérie Télécom'],
    ['aadl', 'AADL'],
    ['air-algerie.svg', 'Air Algérie'],
  ],
  [
    ['caat', 'CAAT'],
    ['caarama', 'Caarama'],
    ['amana.svg', 'Amana'],
  ],
]

export function Partners() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].partners

  return (
    <section id="partners" className="site-container py-16 sm:py-24 scroll-mt-16">
      <h2 className="section-title">{t.title}</h2>
      <p className="mt-3 text-lg text-muted max-w-2xl">{t.intro}</p>
      <div className="mt-10 space-y-8">
        {GROUPS.map((logos, i) => (
          <div key={t.groups[i]}>
            <h3 className="font-heading text-lg font-semibold text-teal">{t.groups[i]}</h3>
            <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {logos.map(([file, name]) => (
                <li key={file} className="h-28 rounded-2xl border border-line bg-white p-4 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/partners/${file.includes('.') ? file : `${file}.png`}`} alt={name} loading="lazy" className="max-h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
