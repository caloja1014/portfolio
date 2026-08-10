/** A calendar month, `YYYY-MM`. Stored structured so ranges stay sortable. */
export type YearMonth = string

/**
 * How much of a range is meaningful. A role is remembered by month; a degree
 * is remembered by year, and rendering "sep 2018 — dec 2023" for it would
 * claim a precision the fact does not have.
 */
export type DatePrecision = 'month' | 'year'

export interface DateRange {
  readonly start: YearMonth
  /** `null` means the range is still open. */
  readonly end: YearMonth | null
  readonly precision: DatePrecision
}

export function parseYearMonth(value: YearMonth): { year: number; month: number } {
  const [year, month] = value.split('-')
  return { year: Number(year), month: Number(month ?? '1') }
}

/** Descending — the most recent range first, open ranges above closed ones. */
export function compareByRecency(a: DateRange, b: DateRange): number {
  if (a.end === null && b.end !== null) return -1
  if (b.end === null && a.end !== null) return 1
  return (b.end ?? b.start).localeCompare(a.end ?? a.start) || b.start.localeCompare(a.start)
}
