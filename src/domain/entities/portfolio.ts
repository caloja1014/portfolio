import type { ArtifactsBoard } from './artifact'
import type { CommunityInvolvement } from './community'
import type { ContactInvitation } from './contact'
import type { LinksBoard } from './links'
import type { Profile } from './profile'
import type { Section } from './section'
import type { SiteMeta, UiCopy } from './site'
import type { StackGroup } from './stack'
import type { Milestone } from './trajectory'
import type { Capability, Project } from './work'

/**
 * The aggregate a content source returns: everything the page needs, in every
 * locale, with nothing resolved yet. The application layer collapses it to one
 * locale; the presentation layer never sees this shape.
 */
export interface Portfolio {
  readonly meta: SiteMeta
  readonly ui: UiCopy
  readonly sections: readonly Section[]
  readonly profile: Profile
  readonly capabilities: readonly Capability[]
  readonly projects: readonly Project[]
  readonly community: CommunityInvolvement
  readonly milestones: readonly Milestone[]
  readonly stack: readonly StackGroup[]
  /** Rendered on `/links`, not on the home page. */
  readonly links: LinksBoard
  /** Rendered on `/artifacts` and `/artifacts/[slug]`, not on the home page. */
  readonly artifacts: ArtifactsBoard
  readonly contact: ContactInvitation
}
