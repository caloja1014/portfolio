import type { StatId } from '../shared/identifier'
import type { LocalizedProse, LocalizedText, LocalizedUrl } from '../shared/localized'

export type AvailabilityStatus = 'open' | 'limited' | 'closed'

export interface Availability {
  readonly status: AvailabilityStatus
  readonly label: LocalizedText
}

/** One cell of the spec-sheet band under the hero. */
export interface Stat {
  readonly id: StatId
  /** Localized because a figure can carry a unit ("9" but also "AWS"). */
  readonly value: LocalizedText
  readonly label: LocalizedText
}

export interface Profile {
  readonly name: string
  readonly role: LocalizedText
  readonly headline: LocalizedText
  readonly intro: LocalizedProse
  readonly availability: Availability
  readonly resumeUrl: LocalizedUrl
  readonly stats: readonly Stat[]
}
