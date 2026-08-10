/**
 * The locales the site is published in. These are UTS locale identifiers and
 * must stay in step with the `i18n.locales` array in `next.config.js` — that
 * config drives the routing, this constant drives the content.
 */
export const LOCALES = ['en-US', 'es-ES'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en-US'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/**
 * Narrows whatever Next hands us — `getStaticProps` types `locale` as an
 * optional string, and a misconfigured route should degrade to the default
 * rather than render `undefined`.
 */
export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE
}

/** The BCP-47 language subtag, for the document's `lang` attribute. */
export function languageOf(locale: Locale): string {
  return locale.split('-')[0] ?? locale
}
