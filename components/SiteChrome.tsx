'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import type { Locale } from '@/lib/dinari-data'
import { useSiteLocale } from '@/components/LocaleProvider'

const NAV_LABELS: Record<
  Locale,
  {
    product: string
    sellers: string
    pricing: string
    track: string
    cta: string
    openMenu: string
    closeMenu: string
    tagline: string
    copyright: string
    footerLinks: {
      wallet: string
      dhamen: string
      sellers: string
      pricing: string
      security: string
      track: string
      contact: string
    }
  }
> = {
  en: {
    product: 'Product',
    sellers: 'For Sellers',
    pricing: 'Pricing',
    track: 'Track',
    cta: 'Get Started',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    tagline: 'Protected DZD wallets, online storefronts & 58-wilaya parcel tracking.',
    copyright: '© 2026 Dinari · www.dinarimob.dz',
    footerLinks: {
      wallet: 'Wallet',
      dhamen: 'Dhamen',
      sellers: 'For Sellers',
      pricing: 'Pricing',
      security: 'Security',
      track: 'Track Parcel',
      contact: 'Contact',
    },
  },
  fr: {
    product: 'Produit',
    sellers: 'Vendeurs',
    pricing: 'Tarifs',
    track: 'Suivi',
    cta: 'Commencer',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    tagline: 'Portefeuilles DZD protégés, vitrines en ligne et suivi sur 58 wilayas.',
    copyright: '© 2026 Dinari · www.dinarimob.dz',
    footerLinks: {
      wallet: 'Wallet',
      dhamen: 'Dhamen',
      sellers: 'Vendeurs',
      pricing: 'Tarifs',
      security: 'Sécurité',
      track: 'Suivi colis',
      contact: 'Contact',
    },
  },
  ar: {
    product: 'المنتج',
    sellers: 'للتجار',
    pricing: 'الأسعار',
    track: 'التتبع',
    cta: 'ابدأ الآن',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    tagline: 'محافظ دينار محمية، متاجر إلكترونية وتتبع الطرود عبر 58 ولاية.',
    copyright: '© 2026 ديناري · www.dinarimob.dz',
    footerLinks: {
      wallet: 'المحفظة',
      dhamen: 'ضامن',
      sellers: 'للتجار',
      pricing: 'الأسعار',
      security: 'الأمان',
      track: 'تتبع الطرد',
      contact: 'تواصل معنا',
    },
  },
}

interface ChromeProps {
  locale?: Locale
  onLocaleChange?: (l: Locale) => void
}

export function SiteNavbar({ locale: propLocale, onLocaleChange }: ChromeProps = {}) {
  const ctx = useSiteLocale()
  const locale = propLocale ?? ctx.locale
  const setLocale = onLocaleChange ?? ctx.setLocale
  const isRtl = locale === 'ar'
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const t = NAV_LABELS[locale]

  const links = [
    { href: '/#pillars', label: t.product, match: '/wallet' },
    { href: '/sellers', label: t.sellers, match: '/sellers' },
    { href: '/pricing', label: t.pricing, match: '/pricing' },
    { href: '/track', label: t.track, match: '/track' },
  ]

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-white/92 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="site-container h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/images/dinari-logo.png"
              alt="Dinari"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg object-contain"
              priority
            />
            <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-[#001A3B]">
              DINARI
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]">
            {links.map((item) => {
              const isActive =
                pathname === item.match ||
                (item.href === '/#pillars' && (pathname === '/wallet' || pathname === '/dhamen'))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors ${
                    isActive
                      ? 'text-[#001A3B] font-semibold'
                      : 'hover:text-[#001A3B]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center rounded-full bg-[#F1F5F9] p-0.5 text-[11px] font-semibold">
              {(['en', 'fr', 'ar'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`px-2.5 py-1 rounded-full transition-colors ${
                    locale === code
                      ? 'bg-[#FCCB1A] text-[#001428]'
                      : 'text-[#475569] hover:text-[#001A3B]'
                  }`}
                >
                  {code === 'ar' ? 'عربي' : code.toUpperCase()}
                </button>
              ))}
            </div>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#0D7377] text-white text-xs sm:text-sm font-semibold hover:bg-[#09595c] transition-colors"
            >
              {t.cta}
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.openMenu}
              className="md:hidden p-2 rounded-full text-[#001A3B] hover:bg-[#F1F5F9]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-50 bg-[#001428]/40 backdrop-blur-xs md:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="absolute top-3 inset-x-4 rounded-3xl bg-white p-5 shadow-2xl border border-[#E2E8F0] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-base text-[#001A3B]">DINARI</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.closeMenu}
                className="p-1.5 rounded-full hover:bg-[#F1F5F9] text-[#475569]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 text-sm font-medium text-[#001A3B]">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-xl hover:bg-[#F8FAFC]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-[#E2E8F0]">
              {(['en', 'fr', 'ar'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`py-2 rounded-full text-xs font-semibold ${
                    locale === code ? 'bg-[#FCCB1A] text-[#001428]' : 'text-[#475569] bg-[#F8FAFC]'
                  }`}
                >
                  {code === 'ar' ? 'عربي' : code.toUpperCase()}
                </button>
              ))}
            </div>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block w-full py-3 rounded-full bg-[#0D7377] text-white text-sm font-semibold text-center"
            >
              {t.cta}
            </Link>
          </aside>
        </div>
      )}
    </>
  )
}

export function SiteFooter({ locale: propLocale }: { locale?: Locale } = {}) {
  const ctx = useSiteLocale()
  const locale = propLocale ?? ctx.locale
  const t = NAV_LABELS[locale]

  const footerItems = [
    { href: '/wallet', label: t.footerLinks.wallet },
    { href: '/dhamen', label: t.footerLinks.dhamen },
    { href: '/sellers', label: t.footerLinks.sellers },
    { href: '/pricing', label: t.footerLinks.pricing },
    { href: '/security', label: t.footerLinks.security },
    { href: '/track', label: t.footerLinks.track },
    { href: '/contact', label: t.footerLinks.contact },
  ]

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F7F8FA] py-12 mt-16">
      <div className="site-container flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-start gap-3">
          <Image
            src="/images/dinari-logo.png"
            alt="Dinari"
            width={28}
            height={28}
            className="w-7 h-7 rounded-lg object-contain mt-0.5"
          />
          <div>
            <Link href="/" className="font-heading font-bold text-base text-[#001A3B]">
              DINARI
            </Link>
            <p className="text-xs text-[#64748B] mt-1 max-w-xs leading-relaxed">{t.tagline}</p>
          </div>
        </div>
        <nav className="grid grid-cols-3 sm:flex sm:flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-[#475569]">
          {footerItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#001A3B] transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="site-container mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#64748B]">
        <span>{t.copyright}</span>
        <a href="mailto:contact@dinarimob.dz" className="font-medium hover:text-[#001A3B] transition-colors">
          contact@dinarimob.dz
        </a>
      </div>
    </footer>
  )
}
