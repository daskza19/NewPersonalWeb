import { createI18n } from 'vue-i18n'

import ca from '@/locales/ca.json'
import en from '@/locales/en.json'
import es from '@/locales/es.json'

export const LOCALES = ['ca', 'es', 'en'] as const
export const DEFAULT_LOCALE: Locale = 'ca'

export type Locale = (typeof LOCALES)[number]
export type MessageSchema = typeof ca

const STORAGE_KEY = 'portfolio:locale'

const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale)

const initialLocale = (): Locale => {
  const stored = sessionStorage.getItem(STORAGE_KEY)
  return isLocale(stored) ? stored : DEFAULT_LOCALE
}

export const i18n = createI18n<[MessageSchema], Locale, false>({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: { ca, es, en },
})

export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale
  sessionStorage.setItem(STORAGE_KEY, locale)
  document.documentElement.lang = locale
}

document.documentElement.lang = i18n.global.locale.value
