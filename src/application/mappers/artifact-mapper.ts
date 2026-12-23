import type { Artifact } from '../../domain/entities/artifact'
import type { UiCopy } from '../../domain/entities/site'
import type { Locale } from '../../domain/shared/locale'
import { resolveProse, resolveText } from '../../domain/shared/localized'
import type { ArtifactCardView, ArtifactDetailView } from '../dto/artifact-view'

export function mapArtifactCard(artifact: Artifact, locale: Locale, ui: UiCopy): ArtifactCardView {
  return {
    id: artifact.id,
    slug: artifact.slug,
    title: resolveText(artifact.title, locale),
    summary: resolveText(artifact.summary, locale),
    kind: artifact.kind,
    kindLabel: resolveText(ui.artifactKind[artifact.kind], locale),
    tags: artifact.tags,
    featured: artifact.featured,
    href: `/artifacts/${artifact.slug}`,
  }
}

export function mapArtifactDetail(
  artifact: Artifact,
  locale: Locale,
  ui: UiCopy,
): ArtifactDetailView {
  return {
    id: artifact.id,
    slug: artifact.slug,
    component: artifact.component,
    title: resolveText(artifact.title, locale),
    summary: resolveText(artifact.summary, locale),
    description: resolveProse(artifact.description, locale),
    howItWorks: resolveProse(artifact.howItWorks, locale),
    kind: artifact.kind,
    kindLabel: resolveText(ui.artifactKind[artifact.kind], locale),
    tags: artifact.tags,
    publishedAt: artifact.publishedAt,
  }
}
