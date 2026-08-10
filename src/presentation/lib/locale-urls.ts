import { DEFAULT_LOCALE, type Locale } from '../../domain/shared/locale'

/**
 * Where a locale of a given path lives.
 *
 * Next serves the default locale unprefixed and every other one under its
 * identifier, so this has to mirror `i18n` in `next.config.js`.
 */
export function localePageUrl(origin: string, locale: Locale, path = '/'): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`
  return path === '/' ? `${origin}${prefix}/` : `${origin}${prefix}${path}`
}

/** The home page, in one locale. */
export function localeHomeUrl(origin: string, locale: Locale): string {
  return localePageUrl(origin, locale, '/')
}
