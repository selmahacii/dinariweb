'use client'

import React, { useState } from 'react'
import { Home, Lock, QrCode, ReceiptText, Send, ShoppingBag, Truck } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PhoneMockup, type Screen } from '@/components/PhoneMockup'

const ICONS = { home: Home, send: Send, qr: QrCode, shop: ShoppingBag, delivery: Truck, protect: Lock, bills: ReceiptText }

export function ServiceExplorer() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].services
  const [screen, setScreen] = useState<Screen>('home')

  return (
    <section id="services" className="bg-mist scroll-mt-16 overflow-x-clip">
      <div className="site-container py-16 sm:py-24">
        <h2 className="section-title">{t.title}</h2>
        <p className="mt-3 text-lg text-muted max-w-2xl">{t.intro}</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16 lg:items-center">
          <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {t.items.map((item) => {
              const id = item.screen as Screen
              const Icon = ICONS[id]
              const active = screen === id
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setScreen(id)}
                    aria-pressed={active}
                    className={`w-full h-full flex items-start gap-3 lg:gap-4 rounded-2xl p-3 lg:p-4 text-start transition-all ${
                      active ? 'bg-white shadow-[0_14px_34px_rgba(3,61,99,0.12)]' : 'hover:bg-white/60'
                    }`}
                  >
                    <span className={`w-10 h-10 lg:w-11 lg:h-11 shrink-0 rounded-xl flex items-center justify-center ${active ? 'bg-ink text-gold' : 'bg-white text-teal'}`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <span>
                      <span className="block font-heading font-semibold leading-snug lg:text-lg">
                        {item.title}
                        {'soon' in item && item.soon && <span className="ms-2 inline-block rounded-md bg-gold/40 px-2 py-0.5 align-middle text-xs">{t.soon}</span>}
                      </span>
                      <span className="hidden lg:block text-sm text-muted">{item.desc}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div>
            <p className="lg:hidden mb-8 text-center text-muted">{t.items.find((i) => i.screen === screen)?.desc}</p>
            <PhoneMockup screen={screen} onScreenChange={setScreen} />
          </div>
        </div>
      </div>
    </section>
  )
}
