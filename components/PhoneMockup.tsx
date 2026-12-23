'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  Check, Home, Lock, Package, QrCode, Send, ShoppingBag, Truck, Wifi,
  ArrowDownLeft, ArrowUpRight, ReceiptText, type LucideIcon,
} from 'lucide-react'
import { COPY, type SiteCopy } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { DinariMark } from '@/components/DinariMark'

export type Screen = 'home' | 'send' | 'qr' | 'shop' | 'delivery' | 'protect' | 'bills'

type ScreenProps = { t: SiteCopy['phone']; money: (n: number) => string; go: (s: Screen) => void }

function useCountUp(target: number) {
  const [value, setValue] = useState(target)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      // now (horodatage rAF) peut précéder start : sans borne basse, p < 0 donnait un solde négatif
      const p = Math.min(Math.max((now - start) / 900, 0), 1)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return value
}

function Success({ label, action, onAction }: { label: string; action: string; onAction: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4">
      <span className="screen-pop w-20 h-20 rounded-full bg-green text-white flex items-center justify-center">
        <Check className="w-10 h-10" strokeWidth={3} />
      </span>
      <p className="font-heading text-xl font-semibold text-center">{label}</p>
      <button type="button" onClick={onAction} className="text-sm font-semibold text-teal underline underline-offset-4">{action}</button>
    </div>
  )
}

function HomeScreen({ t, money, go }: ScreenProps) {
  const [business, setBusiness] = useState(false)
  const balance = useCountUp(business ? 128500 : 24800)
  const actions: [Screen, string, LucideIcon][] = [
    ['send', t.send, Send], ['qr', t.qr, QrCode], ['shop', t.shop, ShoppingBag], ['bills', t.bills, ReceiptText],
  ]
  const rows: [string, number, LucideIcon][] = [[t.received, 4500, ArrowDownLeft], [t.bought, -2000, ShoppingBag], [t.sent, -1200, ArrowUpRight]]
  return (
    <>
      <div className="dinari-brand rounded-3xl p-4 text-white">
        <div className="flex items-center justify-between">
          <p className="text-xs text-white/80">{t.balance}</p>
          <div className="flex rounded-lg bg-white/15 p-0.5 text-[10px] font-medium">
            {[t.personal, t.business].map((label, i) => (
              <button key={label} type="button" onClick={() => setBusiness(i === 1)} className={`rounded-md px-2 py-0.5 ${business === (i === 1) ? 'bg-gold text-ink' : ''}`}>{label}</button>
            ))}
          </div>
        </div>
        <p className="mt-2 font-heading text-3xl font-semibold tabular-nums">{money(balance)}</p>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {actions.map(([id, label, Icon]) => (
          <button key={id} type="button" onClick={() => go(id)} className="flex flex-col items-center gap-1 text-[10px] font-medium">
            <span className="w-12 h-12 rounded-2xl bg-white shadow-sm text-teal flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-90">
              <Icon className="w-5 h-5" />
            </span>
            {label}
          </button>
        ))}
      </div>
      <p className="text-xs font-semibold">{t.recent}</p>
      <ul className="space-y-2">
        {rows.map(([label, value, Icon], i) => (
          <li key={label} className="screen-row flex items-center gap-2.5 rounded-2xl bg-white p-2.5" style={{ animationDelay: `${i * 90}ms` }}>
            <span className="w-8 h-8 rounded-xl bg-mist text-teal flex items-center justify-center"><Icon className="w-4 h-4" /></span>
            <span className="flex-1 text-xs font-medium">{label}</span>
            <span dir="ltr" className={`text-xs font-semibold tabular-nums ${value > 0 ? 'text-green' : ''}`}>{value > 0 ? '+' : '−'}{money(Math.abs(value))}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function SendScreen({ t, money }: ScreenProps) {
  const people = ['Sara', 'Karim', 'Lina', 'Yacine']
  const [who, setWho] = useState(1)
  const [amount, setAmount] = useState(1000)
  const [done, setDone] = useState(false)
  if (done) return <Success label={`${t.sentOk} : ${money(amount)} → ${people[who]}`} action={t.again} onAction={() => setDone(false)} />
  return (
    <>
      <p className="text-sm font-semibold">{t.to}</p>
      <div className="grid grid-cols-4 gap-2">
        {people.map((name, i) => (
          <button key={name} type="button" onClick={() => setWho(i)} aria-pressed={who === i} className="flex flex-col items-center gap-1 text-[11px]">
            <span className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all ${who === i ? 'bg-teal text-white scale-110' : 'bg-white text-teal'}`}>{name[0]}</span>
            {name}
          </button>
        ))}
      </div>
      <div className="rounded-3xl bg-white p-4 text-center">
        <p className="text-xs text-muted">{t.amount}</p>
        <p key={amount} className="screen-pop my-2 font-heading text-4xl font-semibold tabular-nums">{money(amount)}</p>
        <div className="grid grid-cols-3 gap-2">
          {[500, 1000, 2500].map((v) => (
            <button key={v} type="button" onClick={() => setAmount(v)} className={`rounded-xl py-2 text-xs font-semibold tabular-nums ${amount === v ? 'bg-ink text-white' : 'bg-mist'}`}>{v}</button>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setDone(true)} className="mt-auto rounded-2xl bg-gold py-3 text-sm font-semibold text-ink active:scale-95 transition-transform">{t.confirmSend}</button>
    </>
  )
}

function QrScreen({ t }: ScreenProps) {
  const [mine, setMine] = useState(false)
  // Decorative pattern only: not a scannable code.
  const cells = Array.from({ length: 169 }, (_, i) => {
    const x = i % 13, y = Math.floor(i / 13)
    const finder = (cx: number, cy: number) => x >= cx && x < cx + 4 && y >= cy && y < cy + 4
    if (finder(0, 0)) return x === 0 || x === 3 || y === 0 || y === 3
    if (finder(9, 0)) return x === 9 || x === 12 || y === 0 || y === 3
    if (finder(0, 9)) return x === 0 || x === 3 || y === 9 || y === 12
    return (x * 7 + y * 11 + x * y) % 3 === 0
  })
  return (
    <>
      <div className="grid grid-cols-2 rounded-xl bg-white p-1 text-xs font-semibold">
        {[t.scanTab, t.myCode].map((label, i) => (
          <button key={label} type="button" onClick={() => setMine(i === 1)} className={`rounded-lg py-2 ${mine === (i === 1) ? 'bg-ink text-white' : ''}`}>{label}</button>
        ))}
      </div>
      <div className={`flex-1 rounded-3xl flex flex-col items-center justify-center gap-4 ${mine ? 'bg-white' : 'bg-[#0B2233] text-white'}`}>
        <div className="relative w-44 h-44 p-3">
          {!mine && <span className="scan-line absolute inset-x-1 h-0.5 bg-gold shadow-[0_0_14px_3px_#FDCE26]" />}
          {!mine && ['top-0 left-0 border-t-4 border-l-4', 'top-0 right-0 border-t-4 border-r-4', 'bottom-0 left-0 border-b-4 border-l-4', 'bottom-0 right-0 border-b-4 border-r-4'].map((c) => (
            <span key={c} className={`absolute w-7 h-7 border-gold rounded-sm ${c}`} />
          ))}
          <div className={`grid grid-cols-13 w-full h-full ${mine ? '' : 'opacity-40'}`} style={{ gridTemplateColumns: 'repeat(13, 1fr)' }}>
            {cells.map((on, i) => <span key={i} className={on ? (mine ? 'bg-ink' : 'bg-white') : ''} />)}
          </div>
        </div>
        <p className="px-4 text-center text-xs">{mine ? t.showCode : t.scan}</p>
      </div>
    </>
  )
}

/** Illustrated sample products: [file in /public/products, price]. */
const PRODUCTS: [string, number][] = [['bag', 2000], ['watch', 6800], ['care', 3400], ['earbuds', 4500]]

function ShopScreen({ t, money, go }: ScreenProps) {
  const items = PRODUCTS
  const [added, setAdded] = useState<number | null>(null)
  return (
    <>
      <p className="font-heading text-lg font-semibold">{t.shop}</p>
      <div className="grid grid-cols-2 gap-2.5">
        {items.map(([image, price], i) => (
          <div key={price} className="screen-row rounded-2xl bg-white p-2" style={{ animationDelay: `${i * 80}ms` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/products/${image}.svg`} alt={t.products[i]} className="h-20 w-full rounded-xl object-cover" />
            <p className="mt-1.5 text-[11px] font-medium truncate">{t.products[i]}</p>
            <p className="text-xs font-semibold tabular-nums">{money(price)}</p>
            <button type="button" onClick={() => setAdded(i)} className={`mt-1.5 w-full rounded-lg py-1.5 text-[11px] font-semibold ${added === i ? 'bg-green text-white' : 'bg-mist'}`}>{added === i ? t.ordered : t.order}</button>
          </div>
        ))}
      </div>
      {added !== null && (
        <button type="button" onClick={() => go('protect')} className="screen-pop mt-auto rounded-2xl bg-gold py-3 text-sm font-semibold text-ink">{t.order} · {money(items[added][1])}</button>
      )}
    </>
  )
}

function DeliveryScreen({ t, go }: ScreenProps) {
  const [step, setStep] = useState(1)
  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s >= 2 ? 1 : s + 1)), 1800)
    return () => window.clearInterval(id)
  }, [])
  return (
    <>
      <p className="font-heading text-lg font-semibold">{t.parcel}</p>
      <div className="relative h-24 rounded-3xl bg-white overflow-hidden" dir="ltr">
        <span className="absolute inset-x-6 bottom-7 border-t-2 border-dashed border-line" />
        <span className="absolute bottom-8 w-12 h-12 rounded-2xl bg-teal text-white flex items-center justify-center transition-all duration-1000 ease-in-out" style={{ left: `${step * 30}%` }}>
          <Truck className="w-6 h-6" />
        </span>
      </div>
      <ol className="rounded-3xl bg-white p-4 space-y-3">
        {t.steps.map((label, i) => (
          <li key={label} className="flex items-center gap-3 text-xs">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-500 ${i <= step ? 'bg-green text-white' : 'bg-mist'}`}>{i <= step && <Check className="w-3.5 h-3.5" strokeWidth={3} />}</span>
            <span className={i <= step ? 'font-semibold' : 'text-muted'}>{label}</span>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => go('protect')} className="mt-auto rounded-2xl bg-ink py-3 text-sm font-semibold text-white">{t.held}</button>
    </>
  )
}

function ProtectScreen({ t, money }: ScreenProps) {
  const [done, setDone] = useState(false)
  if (done) return <Success label={`${t.released} : ${money(2000)}`} action={t.reset} onAction={() => setDone(false)} />
  return (
    <>
      <div className="flex-1 rounded-3xl bg-white flex flex-col items-center justify-center gap-3 p-4 text-center">
        <span className="relative w-36">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/products/bag.svg" alt={t.products[0]} className="w-full rounded-2xl" />
          <span className="absolute -bottom-3 -end-3 w-11 h-11 rounded-full bg-teal text-white flex items-center justify-center">
            <span className="ring-pulse absolute inset-0 rounded-full border-2 border-teal" />
            <Lock className="w-5 h-5" />
          </span>
        </span>
        <p className="text-sm font-semibold">{t.products[0]}</p>
        <p className="text-xs text-muted">{t.held}</p>
        <p className="font-heading text-3xl font-semibold tabular-nums">{money(2000)}</p>
        <p className="text-xs text-muted">{t.protectHint}</p>
      </div>
      <button type="button" onClick={() => setDone(true)} className="rounded-2xl bg-gold py-3 text-sm font-semibold text-ink active:scale-95 transition-transform">{t.confirmReceipt}</button>
    </>
  )
}

function BillsScreen({ t, money }: ScreenProps) {
  const bills: [string, number][] = [['sonelgaz.png', 3500], ['ade.png', 1850], ['algerie-telecom.png', 2600], ['aadl.png', 7500], ['air-algerie.svg', 12400], ['caat.png', 4200]]
  const [paid, setPaid] = useState<number | null>(null)
  if (paid !== null) {
    return <Success label={`${t.paid} : ${t.billItems[paid]}, ${money(bills[paid][1])}`} action={t.backToBills} onAction={() => setPaid(null)} />
  }
  return (
    <>
      <p className="font-heading text-lg font-semibold">{t.bills}</p>
      <ul className="space-y-1.5">
        {bills.map(([logo, amount], i) => (
          <li key={logo} className="screen-row flex items-center gap-2.5 rounded-2xl bg-white p-1.5" style={{ animationDelay: `${i * 80}ms` }}>
            <span className="w-12 h-9 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/partners/${logo}`} alt="" className="max-h-full max-w-full object-contain" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-xs font-semibold truncate">{t.billItems[i]}</span>
              <span className="block text-[11px] text-muted tabular-nums">{money(amount)}</span>
            </span>
            <button type="button" onClick={() => setPaid(i)} className="rounded-lg bg-gold px-3 py-1.5 text-[11px] font-semibold active:scale-90 transition-transform">{t.pay}</button>
          </li>
        ))}
      </ul>
    </>
  )
}

const SCREENS: Record<Screen, (p: ScreenProps) => React.ReactNode> = {
  home: HomeScreen, send: SendScreen, qr: QrScreen, shop: ShopScreen, delivery: DeliveryScreen, protect: ProtectScreen, bills: BillsScreen,
}

const TOUR: Screen[] = ['home', 'send', 'shop', 'delivery', 'qr']

export function PhoneMockup({
  screen: controlled,
  onScreenChange,
  autoPlay = false,
  floating = false,
}: {
  screen?: Screen
  onScreenChange?: (s: Screen) => void
  autoPlay?: boolean
  floating?: boolean
}) {
  const { locale } = useSiteLocale()
  const t = COPY[locale].phone
  const [internal, setInternal] = useState<Screen>('home')
  const screen = controlled ?? internal
  const [touched, setTouched] = useState(false)
  const stage = useRef<HTMLDivElement>(null)

  const go = (s: Screen) => {
    setInternal(s)
    onScreenChange?.(s)
  }

  useEffect(() => {
    if (!autoPlay || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setInternal((s) => TOUR[(TOUR.indexOf(s) + 1) % TOUR.length]), 4200)
    return () => window.clearInterval(id)
  }, [autoPlay, touched])

  const tilt = (x: number, y: number) => {
    stage.current?.style.setProperty('--ry', `${-14 + x * 18}deg`)
    stage.current?.style.setProperty('--rx', `${6 - y * 12}deg`)
  }

  const money = (n: number) =>
    `${new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(n)} ${COPY[locale].pricing.currency}`

  const View = SCREENS[screen]
  const tabs: [Screen, string, LucideIcon][] = [
    ['home', t.home, Home], ['send', t.send, Send], ['qr', t.qr, QrCode], ['shop', t.shop, ShoppingBag], ['delivery', t.delivery, Package],
  ]

  return (
    <div
      ref={stage}
      className="phone-stage relative mx-auto w-[292px] select-none"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => tilt(0, 0)}
      onPointerDown={() => setTouched(true)}
      onKeyDown={() => setTouched(true)}
      role="group"
      aria-label={t.label}
    >
      <div className="phone-float">
        <div className="phone-body relative h-[600px] w-[292px]">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} aria-hidden="true" className="phone-edge" style={{ transform: `translateZ(${-(i + 1) * 1.4}px)` }} />
          ))}
          <div className="relative h-full rounded-[48px] bg-[#0A1218] p-[9px] ring-1 ring-inset ring-white/25">
            <div className="relative h-full overflow-hidden rounded-[40px] bg-mist text-ink flex flex-col">
              <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold" dir="ltr">
                <span>9:41</span>
                <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-[#0A1218]" />
                <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5" /><span className="h-2.5 w-5 rounded-[3px] bg-ink" /></span>
              </div>
              <div className="flex items-center justify-between px-4 pt-4 pb-2">
                <span className="text-sm font-semibold">{t.hello}</span>
                <span className="w-9 h-9 rounded-xl bg-ink flex items-center justify-center"><DinariMark className="w-6 h-auto" /></span>
              </div>
              <div key={screen} className="screen-enter flex-1 min-h-0 flex flex-col gap-3 px-4 pb-3 overflow-hidden">
                <View t={t} money={money} go={go} />
              </div>
              <nav className="grid grid-cols-5 bg-white px-1 pt-2 pb-4">
                {tabs.map(([id, label, Icon]) => (
                  <button key={id} type="button" onClick={() => go(id)} aria-current={screen === id ? 'page' : undefined} className={`flex flex-col items-center gap-0.5 text-[9px] font-medium ${screen === id ? 'text-teal' : 'text-muted'}`}>
                    <Icon className={`w-5 h-5 transition-transform ${screen === id ? '-translate-y-0.5' : ''}`} />
                    {label}
                  </button>
                ))}
              </nav>
            </div>
            <span aria-hidden="true" className="phone-glare" />
          </div>
        </div>
      </div>

      {floating && (
        <>
          <div aria-hidden="true" className="notif notif-a max-sm:!hidden lg:max-xl:!hidden -start-36 top-16">
            <span className="w-8 h-8 rounded-lg bg-green text-white flex items-center justify-center"><ArrowDownLeft className="w-4 h-4" /></span>
            <span><b className="block">{t.notifPaid}</b><span dir="ltr">+{money(4500)}</span></span>
          </div>
          <div aria-hidden="true" className="notif notif-b max-sm:!hidden lg:max-xl:!hidden -end-28 bottom-36">
            <span className="w-8 h-8 rounded-lg bg-teal text-white flex items-center justify-center"><Truck className="w-4 h-4" /></span>
            <span><b className="block">{t.notifShip}</b>{t.parcel}</span>
          </div>
        </>
      )}
    </div>
  )
}
