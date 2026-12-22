'use client'

import React, { useState } from 'react'
import { Lock, Snowflake, Store, User, Check } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'

/** Where the money sits at each stage: 0 = buyer side, 1 = held, 2 = seller. */
const POSITION = [1, 1, 2, 1]

export function MoneyFlow() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].flow
  const [stage, setStage] = useState(0)
  const position = POSITION[stage]
  const frozen = stage === 3
  const current = t.stages[stage]

  const stations = [
    { label: t.buyer, Icon: User },
    { label: t.vault, Icon: frozen ? Snowflake : Lock },
    { label: t.seller, Icon: position === 2 ? Check : Store },
  ]

  return (
    <div className="rounded-3xl bg-white text-ink p-5 sm:p-7 shadow-[0_30px_70px_rgba(0,20,30,0.35)]">
      <p className="text-sm font-medium text-muted">{t.label}</p>

      <div className="relative mt-5">
        <div className="grid grid-cols-3 text-center">
          {stations.map(({ label, Icon }, i) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <span
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                  i === position ? (frozen ? 'bg-[#DCEBFA] text-[#1D5A96]' : 'bg-teal text-white') : 'bg-mist text-muted'
                }`}
              >
                <Icon className="w-6 h-6" />
              </span>
              <span className="text-xs sm:text-sm font-medium leading-tight">{label}</span>
            </div>
          ))}
        </div>
        <div className="relative h-11 mt-3 rounded-full bg-mist" aria-hidden="true">
          <span
            className="money-chip absolute top-1 bottom-1 w-[calc(33.333%-8px)] rounded-full bg-gold flex items-center justify-center text-sm font-semibold tabular-nums"
            style={{ insetInlineStart: `calc(${position * 33.333}% + 4px)` }}
          >
            {t.amount}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {t.stages.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            onClick={() => setStage(i)}
            aria-pressed={stage === i}
            className={`min-h-11 rounded-xl px-2 text-sm font-medium transition-colors ${
              stage === i ? 'bg-ink text-white' : 'border border-line hover:border-teal'
            }`}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-[9.5rem] sm:min-h-[7.5rem]" aria-live="polite">
        <h2 className="font-heading text-lg font-semibold leading-snug">{current.title}</h2>
        <p className="mt-1.5 text-sm text-muted leading-relaxed">{current.desc}</p>
      </div>
    </div>
  )
}
