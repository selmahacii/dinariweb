'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Locale } from '@/lib/dinari-data'

interface LocaleContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  isRtl: boolean
}

const STORAGE_KEY = 'dinari-locale'

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  isRtl: false,
})

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'en' || saved === 'fr' || saved === 'ar') {
        setLocaleState(saved)
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // Ignore storage access restrictions
    }
  }, [locale])

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale: setLocaleState,
        isRtl: locale === 'ar',
      }}
    >
      {children}
    </LocaleContext.Provider>
  )
}

export function useSiteLocale(): LocaleContextValue {
  return useContext(LocaleContext)
}
