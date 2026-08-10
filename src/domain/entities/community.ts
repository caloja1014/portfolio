import type { FactId } from '../shared/identifier'
import type { LocalizedProse, LocalizedText } from '../shared/localized'
import type { Figure } from './media'

/** A label/value pair in the ruled fact list beside the narrative. */
export interface Fact {
  readonly id: FactId
  readonly label: LocalizedText
  readonly value: LocalizedText
}

export interface CommunityInvolvement {
  readonly organization: LocalizedText
  readonly narrative: LocalizedProse
  readonly facts: readonly Fact[]
  /** The wide plate at the top of the section. */
  readonly hero: Figure
  readonly gallery: readonly Figure[]
}
