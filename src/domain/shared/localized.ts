import { DEFAULT_LOCALE, type Locale } from './locale'

/**
 * A single string in every supported locale.
 *
 * The record is total, so adding a locale to `LOCALES` turns every piece of
 * untranslated copy into a compile error rather than a silent fallback. The
 * resolvers below are still defensive: a future remote content source can
 * return partial records that the type system never saw.
 */
export type LocalizedText = Readonly<Record<Locale, string>>

/** A run of paragraphs in every supported locale. */
export type LocalizedProse = Readonly<Record<Locale, readonly string[]>>

/** A URL that differs per locale (a resume PDF, a localized case study). */
export type LocalizedUrl = Readonly<Record<Locale, string>>

export function resolveText(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text[DEFAULT_LOCALE] ?? ''
}

export function resolveProse(prose: LocalizedProse, locale: Locale): readonly string[] {
  return prose[locale] ?? prose[DEFAULT_LOCALE] ?? []
}

export function resolveUrl(url: LocalizedUrl, locale: Locale): string {
  return url[locale] ?? url[DEFAULT_LOCALE] ?? ''
}

/** Convenience for copy that is a proper noun and reads the same everywhere. */
export function sameInEveryLocale(value: string): LocalizedText {
  return { 'en-US': value, 'es-ES': value }
}

/** Most destinations are one URL for every locale; a resume PDF is not. */
export function sameUrlInEveryLocale(url: string): LocalizedUrl {
  return { 'en-US': url, 'es-ES': url }
}
