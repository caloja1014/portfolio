import type { Locale } from '../../domain/shared/locale'
import type { MetaView, UiCopyView } from './portfolio-view'

/**
 * What an artifact card on `/artifacts` renders — enough to link to the
 * detail page without pulling in the description prose or which component
 * renders it.
 */
export interface ArtifactCardView {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly summary: string
  readonly kind: string
  readonly kindLabel: string
  readonly tags: readonly string[]
  readonly featured: boolean
  readonly href: string
}

/** What `/artifacts/[slug]` renders. */
export interface ArtifactDetailView {
  readonly id: string
  readonly slug: string
  /** The key into the presentation-layer component registry. */
  readonly component: string
  readonly title: string
  readonly summary: string
  readonly description: readonly string[]
  readonly howItWorks: readonly string[]
  readonly kind: string
  readonly kindLabel: string
  readonly tags: readonly string[]
  readonly publishedAt: string
}

/**
 * What `/artifacts` renders — a deliberately small view, the same shape as
 * `LinksPageView`: the board carries the brand and locale switch but none of
 * the home document's phases or nav.
 */
export interface ArtifactsPageView {
  readonly locale: Locale
  readonly meta: MetaView
  readonly ui: UiCopyView
  readonly brand: string
  readonly title: string
  readonly intro: string
  readonly artifacts: readonly ArtifactCardView[]
}

export interface ArtifactPageView {
  readonly locale: Locale
  readonly meta: MetaView
  readonly ui: UiCopyView
  readonly brand: string
  readonly boardTitle: string
  readonly boardHref: string
  readonly artifact: ArtifactDetailView
}
