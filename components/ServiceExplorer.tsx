'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Home, Lock, QrCode, ReceiptText, Send, ShoppingBag, Truck } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { PhoneMockup, type Screen } from '@/components/PhoneMockup'

const ICONS = { home: Home, send: Send, qr: QrCode, shop: ShoppingBag, delivery: Truck, protect: Lock, bills: ReceiptText }

export function ServiceExplorer() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].services
  const [screen, setScreen] = useState<Screen>('send')
  const listRef = useRef<HTMLUListElement>(null)

  // phones: keep the selected chip in view, including when the screen changes from inside the phone
  useEffect(() => {
    const list = listRef.current
    const chip = list?.querySelector('[aria-pressed="true"]')
    if (!list || !chip) return
    const a = chip.getBoundingClientRect()
    const b = list.getBoundingClientRect()
    list.scrollBy({ left: a.left + a.width / 2 - (b.left + b.width / 2), behavior: 'smooth' })
  }, [screen])

  return (
    <section id="services" className="bg-mist scroll-mt-16 overflow-x-clip">
      <div className="site-container py-12 sm:py-24">
        <h2 className="section-title">{t.title}</h2>
        <p className="mt-3 text-lg text-muted max-w-2xl">{t.intro}</p>
        <div className="mt-6 lg:mt-10 grid gap-5 lg:grid-cols-[1fr_360px] lg:gap-16 lg:items-center">
          <ul ref={listRef} className="no-scrollbar -mx-5 flex min-w-0 snap-x gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:grid lg:grid-cols-1 lg:overflow-visible lg:p-0">
            {t.items.map((item) => {
              const id = item.screen as Screen
              const Icon = ICONS[id]
              const active = screen === id
              return (
                <li key={id} className="shrink-0 snap-center">
                  <button
                    type="button"
                    onClick={() => setScreen(id)}
                    aria-pressed={active}
                    className={`w-full h-full flex items-center lg:items-start gap-2 lg:gap-4 rounded-full lg:rounded-2xl py-1.5 ps-1.5 pe-4 lg:p-4 text-start transition-all ${
                      active ? 'bg-white shadow-[0_8px_22px_rgba(3,61,99,0.14)]' : 'bg-white/60 lg:bg-transparent hover:bg-white/60'
                    }`}
                  >
                    <span className={`w-9 h-9 lg:w-11 lg:h-11 shrink-0 rounded-full lg:rounded-xl flex items-center justify-center ${active ? 'bg-ink text-gold' : 'bg-white text-teal'}`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <span>
                      <span className="block whitespace-nowrap lg:whitespace-normal font-heading text-sm lg:text-lg font-semibold leading-snug">
                        {item.title}
                      </span>
                      <span className="hidden lg:block text-sm text-muted">{item.desc}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="min-w-0">
            <p className="lg:hidden mb-6 min-h-12 text-center text-muted">{t.items.find((i) => i.screen === screen)?.desc}</p>
            <PhoneMockup screen={screen} onScreenChange={setScreen} />
          </div>
        </div>
      </div>
    </section>
  )
}
