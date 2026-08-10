import { DEFAULT_LOCALE, type Locale } from '../../domain/shared/locale'

/**
 * Where a locale of the home page lives.
 *
 * Next serves the default locale unprefixed and every other one under its
 * identifier, so this has to mirror `i18n` in `next.config.js`.
 */
export function localeHomeUrl(origin: string, locale: Locale): string {
  return locale === DEFAULT_LOCALE ? `${origin}/` : `${origin}/${locale}`
}
