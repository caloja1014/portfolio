import type { ContactChannelId } from '../shared/identifier'
import type { LocalizedText } from '../shared/localized'

export type ContactChannelKind =
  | 'email'
  | 'phone'
  | 'linkedin'
  | 'github'
  | 'twitter'
  | 'location'

export interface ContactChannel {
  readonly id: ContactChannelId
  readonly kind: ContactChannelKind
  readonly label: LocalizedText
  /** `null` for a channel that states a fact rather than offering an action. */
  readonly href: string | null
  /** Promoted to a button in the contact block rather than the footer rule. */
  readonly primary: boolean
  /**
   * Kept on record but withheld from the page when `false`. A channel that is
   * still reachable is not always one you want published on the open web.
   */
  readonly published: boolean
}

export interface ContactInvitation {
  readonly headline: LocalizedText
  readonly body: LocalizedText
  readonly channels: readonly ContactChannel[]
  readonly copyright: LocalizedText
}
