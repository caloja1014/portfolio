import type { ArtifactId } from '../shared/identifier'
import type { LocalizedProse, LocalizedText } from '../shared/localized'

export type ArtifactKind = 'calculator' | 'tool' | 'visualization' | 'app' | 'writing' | 'game'

/**
 * One interactive build, rendered on its own page rather than embedded from
 * claude.ai: the component ships with this build, so the page it lives on is
 * fully indexable HTML instead of a link out to a host this site doesn't
 * control the SEO of.
 *
 * `component` is the key into the presentation-layer registry
 * (`src/presentation/components/artifacts/registry.ts`) that resolves to the
 * actual React component — named here, never imported here, so this file
 * stays free of React like the rest of `domain`.
 */
export interface Artifact {
  readonly id: ArtifactId
  readonly slug: string
  readonly component: string
  readonly title: LocalizedText
  readonly summary: LocalizedText
  readonly description: LocalizedProse
  /** Ordered steps for using it, shown beside the tool as "How it works". */
  readonly howItWorks: LocalizedProse
  readonly kind: ArtifactKind
  readonly tags: readonly string[]
  /** ISO date, e.g. `"2026-09-25"`. */
  readonly publishedAt: string
  readonly featured: boolean
  readonly published: boolean
}

/**
 * The artifacts board is its own page, the same way `LinksBoard` is: a
 * standalone destination with its own title rather than a phase of the home
 * document's sequence.
 */
export interface ArtifactsBoard {
  readonly title: LocalizedText
  readonly intro: LocalizedText
  readonly items: readonly Artifact[]
}
