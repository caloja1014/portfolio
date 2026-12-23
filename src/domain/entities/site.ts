import type { Locale } from '../shared/locale'
import type { LocalizedText } from '../shared/localized'
import type { ArtifactKind } from './artifact'
import type { ProjectStatus } from './work'

export interface SiteMeta {
  readonly title: LocalizedText
  readonly description: LocalizedText
  /** Absolute origin, used for canonical and Open Graph URLs. */
  readonly url: string
}

/**
 * Interface vocabulary: the words the page says on its own behalf rather than
 * on Carlos's. It lives in the content source with everything else so there is
 * exactly one place a translator has to visit.
 */
export interface UiCopy {
  readonly bookCall: LocalizedText
  readonly downloadResume: LocalizedText
  readonly statusPrefix: LocalizedText
  readonly present: LocalizedText
  readonly openMenu: LocalizedText
  readonly closeMenu: LocalizedText
  readonly menuTitle: LocalizedText
  readonly localeGroupLabel: LocalizedText
  readonly skipToContent: LocalizedText
  readonly phaseLabel: LocalizedText
  readonly backToPortfolio: LocalizedText
  readonly backToArtifacts: LocalizedText
  readonly howItWorks: LocalizedText
  readonly aboutThisTool: LocalizedText
  /** Total over the status union, so a new status cannot ship unlabelled. */
  readonly projectStatus: Readonly<Record<ProjectStatus, LocalizedText>>
  /** Total over the kind union, so a new artifact kind cannot ship unlabelled. */
  readonly artifactKind: Readonly<Record<ArtifactKind, LocalizedText>>
  /** The two-letter switch in the header; not translated, it is the code. */
  readonly localeCode: Readonly<Record<Locale, string>>
  readonly localeName: Readonly<Record<Locale, string>>
}
