import { parseYearMonth, type DateRange } from '../../domain/shared/date-range'
import type { Locale } from '../../domain/shared/locale'

const EN_DASH = ' — '

const monthFormatters = new Map<Locale, Intl.DateTimeFormat>()

function monthFormatter(locale: Locale): Intl.DateTimeFormat {
  let formatter = monthFormatters.get(locale)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
    monthFormatters.set(locale, formatter)
  }
  return formatter
}

function monthName(locale: Locale, value: string): string {
  const { year, month } = parseYearMonth(value)
  // Month is 1-based in the stored value, 0-based in the Date constructor.
  return monthFormatter(locale).format(new Date(Date.UTC(year, month - 1, 1)))
}

/**
 * Renders a range the way the page's spec-sheet chrome expects:
 *
 *   month precision, open        apr 2025 — present
 *   month precision, same year   sep — dec 2021
 *   month precision, spanning    may 2023 — mar 2025
 *   year precision, single year  2025
 *   year precision, spanning     2018 — 2023
 *
 * The chrome is lowercased in CSS, so nothing here has to guess how a locale
 * capitalizes its month abbreviations.
 */
export function formatDateRange(
  range: DateRange,
  locale: Locale,
  presentLabel: string,
): string {
  const start = parseYearMonth(range.start)
  const end = range.end === null ? null : parseYearMonth(range.end)

  if (range.precision === 'year') {
    if (end === null) return `${start.year}${EN_DASH}${presentLabel}`
    return end.year === start.year ? `${start.year}` : `${start.year}${EN_DASH}${end.year}`
  }

  const startMonth = monthName(locale, range.start)

  if (end === null || range.end === null) {
    return `${startMonth} ${start.year}${EN_DASH}${presentLabel}`
  }

  const endMonth = monthName(locale, range.end)

  if (end.year === start.year) {
    return `${startMonth}${EN_DASH}${endMonth} ${end.year}`
  }

  return `${startMonth} ${start.year}${EN_DASH}${endMonth} ${end.year}`
}
