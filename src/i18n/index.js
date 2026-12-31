import { createI18n } from 'vue-i18n'
import en from './en'
import fa from './fa'

const STORAGE_KEY = 'poe_calc_locale'

export function getInitialLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fa') return saved
  } catch {
    // ignore storage errors
  }
  return 'en'
}

export function applyDocumentLocale(locale) {
  document.documentElement.lang = locale
  document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // ignore storage errors
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'en',
  messages: { en, fa }
})
