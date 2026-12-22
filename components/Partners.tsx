'use client'

import React, { useState } from 'react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

/** [name, logo file in /public/partners]. Without a file the name is shown as text. */
const GROUPS: [string, string?][][] = [
  [
    ['CIB, Edahabia', 'cib-edahabia.png'],
    ['BEA'],
    ['BNA', 'bna.png'],
    ['CPA'],
    ['BADR', 'badr.png'],
    ['BDL', 'bdl.png'],
    ['CNEP Banque', 'cnep.png'],
    ['BNH'],
    ['Al Baraka', 'albaraka.png'],
    ['Al Salam Bank', 'al-salam.png'],
    ['Gulf Bank Algérie', 'agb.png'],
    ['BNP Paribas El Djazaïr', 'bnp-paribas.svg'],
    ['Société Générale Algérie'],
    ['Natixis Algérie', 'natixis.png'],
    ['Trust Bank', 'trust-bank.png'],
    ['Fransabank', 'fransabank.png'],
    ['Crédit Agricole CIB', 'ca-cib.svg'],
    ['Citibank', 'citibank.png'],
    ['HSBC Algérie'],
    ['Bank ABC'],
    ['Housing Bank'],
    ['Ziraat Bank'],
  ],
  [
    ['Sonelgaz', 'sonelgaz.png'],
    ['ADE', 'ade.png'],
    ['Algérie Télécom', 'algerie-telecom.png'],
    ['AADL', 'aadl.png'],
    ['Air Algérie', 'air-algerie.svg'],
  ],
  [
    ['CAAT', 'caat.png'],
    ['Caarama', 'caarama.png'],
    ['Amana', 'amana.svg'],
  ],
  [
    ['Yalidine', 'yalidine.png'],
    ['NOEST', 'noest.png'],
    ['Maystro Delivery', 'maystro.svg'],
    ['DHD Livraison', 'dhd.png'],
    ['ZR Express'],
    ['EMS Algérie'],
  ],
]

export function Partners() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].partners
  const [tab, setTab] = useState(0)

  return (
    <section id="partners" className="site-container py-12 sm:py-24 scroll-mt-16">
      <h2 className="section-title">{t.title}</h2>
      <p className="mt-3 text-lg text-muted max-w-2xl">{t.intro}</p>
      <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
        {t.groups.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setTab(i)}
            aria-pressed={tab === i}
            className={`min-h-11 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${tab === i ? 'bg-ink text-white' : 'bg-mist text-ink hover:bg-line'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {GROUPS.map((partners, i) => (
        <ul key={t.groups[i]} hidden={tab !== i} aria-label={t.groups[i]} className="mt-5 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
          {partners.map(([name, file]) => (
            <li key={name} className="h-20 sm:h-24 rounded-2xl border border-line bg-white p-2.5 sm:p-4 flex items-center justify-center text-center">
              {file ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/partners/${file}`} alt={name} loading="lazy" className="max-h-full max-w-full object-contain" />
              ) : (
                <span dir="ltr" className="font-heading text-sm sm:text-base font-semibold leading-tight text-ink">{name}</span>
              )}
            </li>
          ))}
        </ul>
      ))}
    </section>
  )
}
