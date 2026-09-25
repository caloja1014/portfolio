import { ContentIntegrityError } from '../../domain/errors'
import type { Portfolio } from '../../domain/entities/portfolio'

function duplicates(values: readonly string[]): readonly string[] {
  const seen = new Set<string>()
  const repeated = new Set<string>()
  for (const value of values) {
    if (seen.has(value)) repeated.add(value)
    seen.add(value)
  }
  return [...repeated]
}

/**
 * Checks the invariants the page relies on but the type system cannot express.
 *
 * The static content source satisfies these by construction; the point is the
 * next source. A CMS that drops a section or repeats a phase number should
 * fail the build here with a precise message, not render a page with a hole
 * in it.
 */
export function assertPortfolioIntegrity(portfolio: Portfolio): void {
  if (portfolio.sections.length === 0) {
    throw new ContentIntegrityError('no sections were provided')
  }

  const repeatedIds = duplicates(portfolio.sections.map((section) => section.id))
  if (repeatedIds.length > 0) {
    throw new ContentIntegrityError(`duplicate section ids: ${repeatedIds.join(', ')}`)
  }

  const repeatedPhases = duplicates(
    portfolio.sections.map((section) => String(section.phase)),
  )
  if (repeatedPhases.length > 0) {
    throw new ContentIntegrityError(`duplicate section phases: ${repeatedPhases.join(', ')}`)
  }

  const empties: string[] = []
  if (portfolio.capabilities.length === 0) empties.push('capabilities')
  if (portfolio.projects.length === 0) empties.push('projects')
  if (portfolio.milestones.length === 0) empties.push('milestones')
  if (portfolio.stack.length === 0) empties.push('stack')
  if (portfolio.contact.channels.length === 0) empties.push('contact channels')
  if (empties.length > 0) {
    throw new ContentIntegrityError(`empty collections: ${empties.join(', ')}`)
  }

  const primaryChannel = portfolio.contact.channels.find((channel) => channel.primary)
  if (primaryChannel === undefined) {
    throw new ContentIntegrityError('no contact channel is marked primary')
  }
  if (!primaryChannel.published) {
    throw new ContentIntegrityError('the primary contact channel is unpublished')
  }
  if (primaryChannel.href === null) {
    throw new ContentIntegrityError('the primary contact channel has no href')
  }

  const repeatedProjects = duplicates(portfolio.projects.map((project) => project.id))
  if (repeatedProjects.length > 0) {
    throw new ContentIntegrityError(`duplicate project ids: ${repeatedProjects.join(', ')}`)
  }

  // `/links` is a page of its own, so an empty board is a page of nothing.
  if (!portfolio.links.items.some((link) => link.published)) {
    throw new ContentIntegrityError('the links board has no published links')
  }

  const repeatedLinks = duplicates(portfolio.links.items.map((link) => link.id))
  if (repeatedLinks.length > 0) {
    throw new ContentIntegrityError(`duplicate link ids: ${repeatedLinks.join(', ')}`)
  }

  const repeatedArtifactIds = duplicates(portfolio.artifacts.items.map((artifact) => artifact.id))
  if (repeatedArtifactIds.length > 0) {
    throw new ContentIntegrityError(`duplicate artifact ids: ${repeatedArtifactIds.join(', ')}`)
  }

  const repeatedArtifactSlugs = duplicates(
    portfolio.artifacts.items.map((artifact) => artifact.slug),
  )
  if (repeatedArtifactSlugs.length > 0) {
    throw new ContentIntegrityError(`duplicate artifact slugs: ${repeatedArtifactSlugs.join(', ')}`)
  }
}
