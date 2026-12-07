import { createI18n } from 'vue-i18n'
import quasarLangEnUS from 'quasar/lang/en-US'
import quasarLangZhCN from 'quasar/lang/zh-CN'

export type AppLocale = 'en' | 'zh-CN'

type QuasarLangApi = { set: (lang: typeof quasarLangEnUS) => void }

/** Empty / unknown → English. Recognises zh / zh-CN. */
export function normalizeLocale(raw: string | null | undefined): AppLocale {
  const v = (raw ?? '').trim()
  if (!v || v === 'en' || v === 'en-US') return 'en'
  if (v === 'zh' || v === 'zh-CN' || v.toLowerCase() === 'zh-cn') return 'zh-CN'
  return 'en'
}

const i18n = createI18n({
  legacy: false,
  locale: 'en' as AppLocale,
  fallbackLocale: 'en' as AppLocale,
  missingWarn: false,
  fallbackWarn: false,
  // English source strings are the keys; locale packs load at runtime from the driver
  // (driver/locales/ next to config.toml), e.g. GET /locales/zh-CN.json → driver/locales/zh-CN.json
  messages: {
    en: {},
    'zh-CN': {},
  },
})

export default i18n

const loadedLocales = new Set<string>(['en'])

/** Fetch a locale pack from the driver (`/locales/{BCP47}.json`). */
export async function ensureLocaleMessages(raw: string | null | undefined): Promise<AppLocale> {
  const locale = normalizeLocale(raw)
  if (locale === 'en' || loadedLocales.has(locale)) return locale

  try {
    const res = await fetch(`/locales/${encodeURIComponent(locale)}.json`, { cache: 'no-cache' })
    if (!res.ok) {
      console.warn(`[i18n] locale pack not found: ${locale} (${res.status})`)
      return 'en'
    }
    const messages = (await res.json()) as Record<string, string>
    i18n.global.setLocaleMessage(locale, messages)
    loadedLocales.add(locale)
    return locale
  } catch (err) {
    console.warn(`[i18n] failed to load locale pack: ${locale}`, err)
    return 'en'
  }
}

/** Apply Pilot + Quasar UI language from config.toml `language`. */
export function applyLocale(locale: AppLocale, quasar?: { lang: QuasarLangApi }) {
  i18n.global.locale.value = locale
  if (quasar?.lang) {
    quasar.lang.set(locale === 'zh-CN' ? quasarLangZhCN : quasarLangEnUS)
  }
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', locale === 'zh-CN' ? 'zh-CN' : 'en')
  }
}

/** Load pack if needed, then switch UI language. */
export async function loadAndApplyLocale(
  raw: string | null | undefined,
  quasar?: { lang: QuasarLangApi },
) {
  const locale = await ensureLocaleMessages(raw)
  applyLocale(locale, quasar)
}
