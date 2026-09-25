import type { Portfolio } from '../../domain/entities/portfolio'
import type { Locale } from '../../domain/shared/locale'
import { resolveText } from '../../domain/shared/localized'
import type { ArtifactPageView } from '../dto/artifact-view'
import { mapArtifactDetail } from './artifact-mapper'
import { mapUiCopy } from './ui-mapper'

/** `null` when the slug does not resolve to a published artifact — a 404. */
export function toArtifactPageView(
  portfolio: Portfolio,
  slug: string,
  locale: Locale,
): ArtifactPageView | null {
  const artifact = portfolio.artifacts.items.find(
    (candidate) => candidate.slug === slug && candidate.published,
  )
  if (artifact === undefined) return null

  const detail = mapArtifactDetail(artifact, locale, portfolio.ui)

  return {
    locale,
    meta: {
      title: `${detail.title} — ${portfolio.profile.name}`,
      description: detail.summary,
      url: portfolio.meta.url,
    },
    ui: mapUiCopy(portfolio.ui, locale),
    brand: portfolio.profile.name,
    boardTitle: resolveText(portfolio.artifacts.title, locale),
    boardHref: '/artifacts',
    artifact: detail,
  }
}
