import type { ProfileLinkId } from '../shared/identifier'
import type { LocalizedText, LocalizedUrl } from '../shared/localized'

export type ProfileLinkKind =
  | 'linkedin'
  | 'github'
  | 'strava'
  | 'instagram'
  | 'twitter'
  | 'email'
  | 'resume'
  | 'website'

/**
 * One row of the links board — the "everything in one place" list that a
 * Linktree profile carries, rendered here as blueprint objects.
 *
 * `href` is localized because not every destination is one URL: the resume is
 * a different PDF per language. Use `sameUrlInEveryLocale` for the rest.
 */
export interface ProfileLink {
  readonly id: ProfileLinkId
  readonly kind: ProfileLinkKind
  readonly label: LocalizedText
  readonly description: LocalizedText | null
  /** The handle shown alongside the row, when the destination has one. */
  readonly handle: string | null
  readonly href: LocalizedUrl
  readonly published: boolean
}

/**
 * The links board is its own page rather than a phase of the portfolio: it is
 * the address you paste into a bio, and it carries its own title instead of a
 * phase number in the home document's sequence.
 */
export interface LinksBoard {
  readonly title: LocalizedText
  readonly intro: LocalizedText
  readonly items: readonly ProfileLink[]
}
