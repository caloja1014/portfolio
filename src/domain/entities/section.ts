import type { SectionId } from '../shared/identifier'
import type { LocalizedText } from '../shared/localized'

/**
 * Which block of the page a section drives. The presentation layer switches on
 * this, so adding a section kind is a compile error until it is rendered.
 */
export type SectionKind =
  | 'intro'
  | 'capabilities'
  | 'work'
  | 'community'
  | 'trajectory'
  | 'stack'
  | 'contact'

/**
 * The page is a numbered sequence of phases. Both the kicker above a section
 * and the entry in the header nav are derived from this, so the numbering can
 * never drift between the two.
 */
export interface Section {
  readonly id: SectionId
  readonly kind: SectionKind
  /** Rendered zero-padded: phase 2 reads "PHASE 02". */
  readonly phase: number
  readonly kicker: LocalizedText
  /** `null` keeps the section out of the header nav. */
  readonly navLabel: LocalizedText | null
}
