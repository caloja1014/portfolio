import type { CommunityInvolvement, Fact } from '../../domain/entities/community'
import type { ContactChannel, ContactInvitation } from '../../domain/entities/contact'
import type { Figure, ImageAsset } from '../../domain/entities/media'
import type { Portfolio } from '../../domain/entities/portfolio'
import type { Profile, Stat } from '../../domain/entities/profile'
import type { Section } from '../../domain/entities/section'
import type { UiCopy } from '../../domain/entities/site'
import type { StackGroup } from '../../domain/entities/stack'
import type { Milestone } from '../../domain/entities/trajectory'
import type { Capability, Project, ProjectStatus, Tag } from '../../domain/entities/work'
import { compareByRecency } from '../../domain/shared/date-range'
import { LOCALES, type Locale } from '../../domain/shared/locale'
import { resolveProse, resolveText, resolveUrl } from '../../domain/shared/localized'
import type {
  CapabilityView,
  CommunityView,
  ContactChannelView,
  ContactView,
  FactView,
  FigureView,
  ImageView,
  MilestoneView,
  NavItemView,
  PortfolioView,
  ProfileView,
  ProjectView,
  SectionView,
  StackGroupView,
  StatView,
  TagView,
  UiCopyView,
} from '../dto/portfolio-view'
import { formatDateRange } from '../services/date-range-formatter'

const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'live',
  'delivered',
  'shipped',
  'ongoing',
  'archived',
]

function formatPhase(phase: number): string {
  return phase.toString().padStart(2, '0')
}

function mapImage(image: ImageAsset, locale: Locale): ImageView {
  return {
    src: image.src,
    alt: resolveText(image.alt, locale),
    width: image.width,
    height: image.height,
    objectPosition: `${image.focalPoint.x}% ${image.focalPoint.y}%`,
  }
}

function mapFigure(figure: Figure, locale: Locale): FigureView {
  return {
    id: figure.id,
    image: mapImage(figure.image, locale),
    caption: figure.caption === null ? null : resolveText(figure.caption, locale),
  }
}

function mapStat(stat: Stat, locale: Locale): StatView {
  return {
    id: stat.id,
    value: resolveText(stat.value, locale),
    label: resolveText(stat.label, locale),
  }
}

function mapProfile(profile: Profile, locale: Locale): ProfileView {
  return {
    name: profile.name,
    role: resolveText(profile.role, locale),
    headline: resolveText(profile.headline, locale),
    intro: resolveProse(profile.intro, locale),
    availability: {
      status: profile.availability.status,
      label: resolveText(profile.availability.label, locale),
    },
    resumeUrl: resolveUrl(profile.resumeUrl, locale),
    stats: profile.stats.map((stat) => mapStat(stat, locale)),
  }
}

function mapCapability(capability: Capability, locale: Locale): CapabilityView {
  return {
    id: capability.id,
    title: resolveText(capability.title, locale),
    description: resolveText(capability.description, locale),
  }
}

function mapTag(tag: Tag, locale: Locale): TagView {
  return { id: tag.id, label: resolveText(tag.label, locale), emphasis: tag.emphasis }
}

function mapProject(project: Project, locale: Locale, ui: UiCopy): ProjectView {
  const statusLabel =
    project.statusNote === null
      ? resolveText(ui.projectStatus[project.status], locale)
      : resolveText(project.statusNote, locale)

  return {
    id: project.id,
    title: resolveText(project.title, locale),
    client: resolveText(project.client, locale),
    period:
      project.period === null
        ? null
        : formatDateRange(project.period, locale, resolveText(ui.present, locale)),
    status: project.status,
    statusLabel,
    summary: resolveProse(project.summary, locale),
    tags: project.tags.map((tag) => mapTag(tag, locale)),
    gallery: project.gallery.map((figure) => mapFigure(figure, locale)),
    link:
      project.link === null
        ? null
        : { href: project.link.href, label: resolveText(project.link.label, locale) },
    featured: project.featured,
  }
}

function mapFact(fact: Fact, locale: Locale): FactView {
  return {
    id: fact.id,
    label: resolveText(fact.label, locale),
    value: resolveText(fact.value, locale),
  }
}

function mapCommunity(community: CommunityInvolvement, locale: Locale): CommunityView {
  return {
    organization: resolveText(community.organization, locale),
    narrative: resolveProse(community.narrative, locale),
    facts: community.facts.map((fact) => mapFact(fact, locale)),
    hero: mapFigure(community.hero, locale),
    gallery: community.gallery.map((figure) => mapFigure(figure, locale)),
  }
}

function mapMilestone(milestone: Milestone, locale: Locale, ui: UiCopy): MilestoneView {
  return {
    id: milestone.id,
    kind: milestone.kind,
    title: resolveText(milestone.title, locale),
    organization: resolveText(milestone.organization, locale),
    location: resolveText(milestone.location, locale),
    period: formatDateRange(milestone.period, locale, resolveText(ui.present, locale)),
    summary: milestone.summary === null ? null : resolveText(milestone.summary, locale),
    current: milestone.period.end === null,
  }
}

function mapStackGroup(group: StackGroup, locale: Locale): StackGroupView {
  return {
    id: group.id,
    label: resolveText(group.label, locale),
    entries: group.entries.map((entry) => resolveText(entry, locale)),
  }
}

function mapContactChannel(channel: ContactChannel, locale: Locale): ContactChannelView {
  return {
    id: channel.id,
    kind: channel.kind,
    label: resolveText(channel.label, locale),
    href: channel.href,
    primary: channel.primary,
  }
}

function mapContact(contact: ContactInvitation, locale: Locale): ContactView {
  return {
    headline: resolveText(contact.headline, locale),
    body: resolveText(contact.body, locale),
    // Unpublished channels never reach the view, so no component has to
    // remember to check a flag before rendering one.
    channels: contact.channels
      .filter((channel) => channel.published)
      .map((channel) => mapContactChannel(channel, locale)),
    copyright: resolveText(contact.copyright, locale),
  }
}

function mapSection(section: Section, locale: Locale): SectionView {
  return {
    id: section.id,
    kind: section.kind,
    phase: formatPhase(section.phase),
    kicker: resolveText(section.kicker, locale),
    navLabel: section.navLabel === null ? null : resolveText(section.navLabel, locale),
  }
}

function mapUiCopy(ui: UiCopy, locale: Locale): UiCopyView {
  const projectStatus = Object.fromEntries(
    PROJECT_STATUSES.map((status) => [status, resolveText(ui.projectStatus[status], locale)]),
  ) as Record<ProjectStatus, string>

  return {
    bookCall: resolveText(ui.bookCall, locale),
    downloadResume: resolveText(ui.downloadResume, locale),
    statusPrefix: resolveText(ui.statusPrefix, locale),
    present: resolveText(ui.present, locale),
    openMenu: resolveText(ui.openMenu, locale),
    closeMenu: resolveText(ui.closeMenu, locale),
    menuTitle: resolveText(ui.menuTitle, locale),
    localeGroupLabel: resolveText(ui.localeGroupLabel, locale),
    skipToContent: resolveText(ui.skipToContent, locale),
    phaseLabel: resolveText(ui.phaseLabel, locale),
    projectStatus,
    locales: LOCALES.map((candidate) => ({
      locale: candidate,
      code: ui.localeCode[candidate],
      name: ui.localeName[candidate],
    })),
  }
}

/**
 * Roles first, most recent at the top, then education the same way. Sorting on
 * recency alone would interleave a degree that finished in December with a job
 * that finished the previous May, which is not how a trajectory reads.
 */
function orderMilestones(milestones: readonly Milestone[]): readonly Milestone[] {
  const byRecency = (a: Milestone, b: Milestone) => compareByRecency(a.period, b.period)
  return [
    ...milestones.filter((milestone) => milestone.kind === 'role').sort(byRecency),
    ...milestones.filter((milestone) => milestone.kind === 'education').sort(byRecency),
  ]
}

/**
 * Collapses the multi-locale aggregate to the one locale being rendered.
 *
 * Curated order is preserved for anything an editor sequenced by hand
 * (sections, capabilities, projects, stack); the trajectory is ordered here so
 * a content source cannot ship it out of order.
 */
export function toPortfolioView(portfolio: Portfolio, locale: Locale): PortfolioView {
  const sections = portfolio.sections.map((section) => mapSection(section, locale))

  const nav: NavItemView[] = sections
    .filter((section): section is SectionView & { navLabel: string } => section.navLabel !== null)
    .map((section) => ({
      id: section.id,
      href: `#${section.id}`,
      phase: section.phase,
      label: section.navLabel,
    }))

  return {
    locale,
    meta: {
      title: resolveText(portfolio.meta.title, locale),
      description: resolveText(portfolio.meta.description, locale),
      url: portfolio.meta.url,
    },
    ui: mapUiCopy(portfolio.ui, locale),
    sections,
    nav,
    profile: mapProfile(portfolio.profile, locale),
    capabilities: portfolio.capabilities.map((capability) => mapCapability(capability, locale)),
    projects: portfolio.projects.map((project) =>
      mapProject(project, locale, portfolio.ui),
    ),
    community: mapCommunity(portfolio.community, locale),
    milestones: orderMilestones(portfolio.milestones).map((milestone) =>
      mapMilestone(milestone, locale, portfolio.ui),
    ),
    stack: portfolio.stack.map((group) => mapStackGroup(group, locale)),
    contact: mapContact(portfolio.contact, locale),
  }
}
