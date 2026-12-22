'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { COPY } from '@/lib/dinari-i18n'
import { useSiteLocale } from '@/components/LocaleProvider'
import { DinariMark } from '@/components/DinariMark'

function LanguageSwitch() {
  const { locale, setLocale } = useSiteLocale()
  return (
    <div className="flex rounded-lg bg-white/10 p-0.5 text-sm font-medium" dir="ltr">
      {(['fr', 'ar', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={`min-w-9 rounded-md px-2 py-1 ${locale === code ? 'bg-gold text-ink' : 'text-white/80 hover:text-white'}`}
        >
          {code === 'ar' ? 'ع' : code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function SiteNavbar() {
  const { locale } = useSiteLocale()
  const t = COPY[locale].nav
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  const links = [
    { href: '/dhamen', label: t.how },
    { href: '/sellers', label: t.sellers },
    { href: '/wallet', label: t.wallet },
    { href: '/pricing', label: t.pricing },
    { href: '/track', label: t.track },
  ]

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink text-white">
      <div className="site-container h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-heading text-xl font-semibold">
          <DinariMark className="h-5 w-auto" />
          Dinari
        </Link>
        <nav className="hidden lg:flex items-center gap-6 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className={pathname === link.href ? 'text-gold font-medium' : 'text-white/80 hover:text-white'}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <Link href="/contact" className="hidden sm:inline-flex rounded-lg bg-gold text-ink px-4 py-2 text-sm font-semibold">
            {t.cta}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? t.closeMenu : t.openMenu}
            className="lg:hidden p-2"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden site-container flex flex-col gap-1 pb-4">
          {[...links, { href: '/security', label: t.security }, { href: '/contact', label: t.contact }].map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-2.5 text-white/90">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

export function SiteFooter() {
  const { locale } = useSiteLocale()
  const t = COPY[locale]
  const links = [
    { href: '/dhamen', label: t.nav.how },
    { href: '/sellers', label: t.nav.sellers },
    { href: '/wallet', label: t.nav.wallet },
    { href: '/pricing', label: t.nav.pricing },
    { href: '/security', label: t.nav.security },
    { href: '/track', label: t.nav.track },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <footer className="bg-ink text-white">
      <div className="site-container py-12 flex flex-col md:flex-row justify-between gap-8">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5 font-heading text-xl font-semibold">
            <DinariMark className="h-5 w-auto" />
            Dinari
          </div>
          <p className="mt-2 font-medium">{t.footer.tagline}</p>
          <p className="mt-4 text-sm text-white/70">{t.footer.disclaimer}</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm self-start">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-white/80 hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="site-container border-t border-white/15 py-5 flex flex-wrap justify-between gap-2 text-sm text-white/70">
        <span>© 2026 Dinari, {t.footer.address}</span>
        <a href="mailto:contact@dinarimob.dz">contact@dinarimob.dz</a>
      </div>
    </footer>
  )
}
