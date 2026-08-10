import type { Locale } from '../../domain/shared/locale'
import type { MetaView, ProfileLinkView, UiCopyView } from './portfolio-view'

/**
 * What `/links` renders. A deliberately small view: the board is a standalone
 * page, so it carries the brand and the locale switch but none of the home
 * document's phases or nav.
 */
export interface LinksPageView {
  readonly locale: Locale
  readonly meta: MetaView
  readonly ui: UiCopyView
  readonly brand: string
  readonly title: string
  readonly intro: string
  readonly links: readonly ProfileLinkView[]
}
