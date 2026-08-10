import type { DateRange } from '../shared/date-range'
import type { MilestoneId } from '../shared/identifier'
import type { LocalizedText } from '../shared/localized'

export type MilestoneKind = 'role' | 'education'

export interface Milestone {
  readonly id: MilestoneId
  readonly kind: MilestoneKind
  readonly title: LocalizedText
  readonly organization: LocalizedText
  /** City, or the working arrangement where that is the notable part. */
  readonly location: LocalizedText
  readonly period: DateRange
  readonly summary: LocalizedText | null
}
