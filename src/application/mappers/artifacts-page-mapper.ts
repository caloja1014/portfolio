import type { Portfolio } from '../../domain/entities/portfolio'
import type { Locale } from '../../domain/shared/locale'
import { resolveText } from '../../domain/shared/localized'
import type { ArtifactsPageView } from '../dto/artifact-view'
import { mapArtifactCard } from './artifact-mapper'
import { mapUiCopy } from './ui-mapper'

export function toArtifactsPageView(portfolio: Portfolio, locale: Locale): ArtifactsPageView {
  const title = resolveText(portfolio.artifacts.title, locale)
  const intro = resolveText(portfolio.artifacts.intro, locale)

  return {
    locale,
    meta: {
      // The board has no separate SEO copy: its own title and lead are the
      // best description of it that exists.
      title: `${title} — ${portfolio.profile.name}`,
      description: intro,
      url: portfolio.meta.url,
    },
    ui: mapUiCopy(portfolio.ui, locale),
    brand: portfolio.profile.name,
    title,
    intro,
    artifacts: portfolio.artifacts.items
      .filter((artifact) => artifact.published)
      .map((artifact) => mapArtifactCard(artifact, locale, portfolio.ui)),
  }
}
