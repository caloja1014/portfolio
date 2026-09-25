import type { Portfolio } from '../../domain/entities/portfolio'
import { artifactsBoard } from './artifacts.content'
import { capabilities } from './capabilities.content'
import { community } from './community.content'
import { contact } from './contact.content'
import { linksBoard } from './links.content'
import { profile } from './profile.content'
import { projects } from './projects.content'
import { sections } from './sections.content'
import { siteMeta, uiCopy } from './site.content'
import { stack } from './stack.content'
import { milestones } from './trajectory.content'

/**
 * The portfolio as it ships with the build. One typed module per section, so
 * editing a project does not mean scrolling past the whole site.
 */
export const portfolioContent: Portfolio = {
  meta: siteMeta,
  ui: uiCopy,
  sections,
  profile,
  capabilities,
  projects,
  community,
  milestones,
  stack,
  links: linksBoard,
  artifacts: artifactsBoard,
  contact,
}
