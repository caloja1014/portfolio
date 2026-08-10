import type { DateRange } from '../shared/date-range'
import type { CapabilityId, ProjectId, TagId } from '../shared/identifier'
import type { LocalizedProse, LocalizedText } from '../shared/localized'
import type { Figure } from './media'

/** One cell of the "what I do" grid. */
export interface Capability {
  readonly id: CapabilityId
  readonly title: LocalizedText
  readonly description: LocalizedText
}

export type ProjectStatus = 'live' | 'delivered' | 'shipped' | 'ongoing' | 'archived'

export type TagEmphasis = 'default' | 'highlight'

export interface Tag {
  readonly id: TagId
  readonly label: LocalizedText
  readonly emphasis: TagEmphasis
}

export interface ExternalLink {
  readonly href: string
  readonly label: LocalizedText
}

export interface Project {
  readonly id: ProjectId
  readonly title: LocalizedText
  readonly client: LocalizedText
  /** `null` for work that is not pinned to a period — a standing entry. */
  readonly period: DateRange | null
  readonly status: ProjectStatus
  /**
   * Replaces the rendered status word when the plain vocabulary does not fit —
   * the Space Apps entry reports "three runs", not a delivery state.
   */
  readonly statusNote: LocalizedText | null
  readonly summary: LocalizedProse
  readonly tags: readonly Tag[]
  readonly gallery: readonly Figure[]
  readonly link: ExternalLink | null
  /** Drawn with the accent frame rather than the neutral one. */
  readonly featured: boolean
}
