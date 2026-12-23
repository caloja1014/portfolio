import type { AvailabilityStatus } from '../../domain/entities/profile'
import type { SectionKind } from '../../domain/entities/section'
import type { MilestoneKind } from '../../domain/entities/trajectory'
import type { ProjectStatus, TagEmphasis } from '../../domain/entities/work'
import type { Locale } from '../../domain/shared/locale'

/*
 * The shape the page renders.
 *
 * Everything here is resolved to a single locale and is plain JSON: these
 * objects travel through `getStaticProps`, so no `undefined`, no `Date`, no
 * class instances, no functions. Components read this and nothing else, which
 * is what keeps them ignorant of where the content came from.
 */

export interface ImageView {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
  /** Ready for CSS `object-position`, e.g. `"50% 30%"`. */
  readonly objectPosition: string
}

export interface FigureView {
  readonly id: string
  readonly image: ImageView
  readonly caption: string | null
}

export interface StatView {
  readonly id: string
  readonly value: string
  readonly label: string
}

export interface AvailabilityView {
  readonly status: AvailabilityStatus
  readonly label: string
}

export interface ProfileView {
  readonly name: string
  readonly role: string
  readonly headline: string
  readonly intro: readonly string[]
  readonly availability: AvailabilityView
  readonly resumeUrl: string
  readonly stats: readonly StatView[]
}

export interface CapabilityView {
  readonly id: string
  readonly title: string
  readonly description: string
}

export interface TagView {
  readonly id: string
  readonly label: string
  readonly emphasis: TagEmphasis
}

export interface LinkView {
  readonly href: string
  readonly label: string
}

export interface ProjectView {
  readonly id: string
  readonly title: string
  readonly client: string
  readonly period: string | null
  readonly status: ProjectStatus
  /** Already resolved: the note when there is one, the status word otherwise. */
  readonly statusLabel: string
  readonly summary: readonly string[]
  readonly tags: readonly TagView[]
  readonly gallery: readonly FigureView[]
  readonly link: LinkView | null
  readonly featured: boolean
}

export interface FactView {
  readonly id: string
  readonly label: string
  readonly value: string
}

export interface CommunityView {
  readonly organization: string
  readonly narrative: readonly string[]
  readonly facts: readonly FactView[]
  readonly hero: FigureView
  readonly gallery: readonly FigureView[]
}

export interface MilestoneView {
  readonly id: string
  readonly kind: MilestoneKind
  readonly title: string
  readonly organization: string
  readonly location: string
  readonly period: string
  readonly summary: string | null
  /** Drawn as the solid marker on the trajectory rule. */
  readonly current: boolean
}

export interface StackGroupView {
  readonly id: string
  readonly label: string
  readonly entries: readonly string[]
}

export interface ProfileLinkView {
  readonly id: string
  readonly kind: string
  readonly label: string
  readonly description: string | null
  readonly handle: string | null
  readonly href: string
  /** Leaves the site, so it opens in a new tab and gets `rel="noreferrer"`. */
  readonly external: boolean
}

export interface ContactChannelView {
  readonly id: string
  readonly kind: string
  readonly label: string
  readonly href: string | null
  readonly primary: boolean
}

export interface ContactView {
  readonly headline: string
  readonly body: string
  readonly channels: readonly ContactChannelView[]
  readonly copyright: string
}

export interface SectionView {
  readonly id: string
  readonly kind: SectionKind
  /** Zero-padded for display: `"02"`. */
  readonly phase: string
  readonly kicker: string
  readonly navLabel: string | null
}

export interface NavItemView {
  readonly id: string
  readonly href: string
  readonly phase: string
  readonly label: string
}

export interface LocaleOptionView {
  readonly locale: Locale
  readonly code: string
  readonly name: string
}

export interface UiCopyView {
  readonly bookCall: string
  readonly downloadResume: string
  readonly statusPrefix: string
  readonly present: string
  readonly openMenu: string
  readonly closeMenu: string
  readonly menuTitle: string
  readonly localeGroupLabel: string
  readonly skipToContent: string
  readonly phaseLabel: string
  readonly backToPortfolio: string
  readonly backToArtifacts: string
  readonly howItWorks: string
  readonly aboutThisTool: string
  readonly projectStatus: Readonly<Record<ProjectStatus, string>>
  readonly locales: readonly LocaleOptionView[]
}

export interface MetaView {
  readonly title: string
  readonly description: string
  readonly url: string
}

export interface PortfolioView {
  readonly locale: Locale
  readonly meta: MetaView
  readonly ui: UiCopyView
  readonly sections: readonly SectionView[]
  readonly nav: readonly NavItemView[]
  readonly profile: ProfileView
  readonly capabilities: readonly CapabilityView[]
  readonly projects: readonly ProjectView[]
  readonly community: CommunityView
  readonly milestones: readonly MilestoneView[]
  readonly stack: readonly StackGroupView[]
  readonly contact: ContactView
}

/**
 * The channel every "book a call" points at. Guaranteed to exist and to carry
 * an href by `assertPortfolioIntegrity`, so this throws rather than making
 * every caller handle an absence the content cannot actually have.
 */
export function primaryContactChannel(view: PortfolioView): ContactChannelView & {
  href: string
} {
  const channel = view.contact.channels.find((candidate) => candidate.primary)
  if (!channel || channel.href === null) {
    throw new Error('The portfolio view has no primary contact channel with an href.')
  }
  return { ...channel, href: channel.href }
}

/** Looks a section up by kind so a component can ask for its own header. */
export function sectionOfKind(view: PortfolioView, kind: SectionKind): SectionView {
  const section = view.sections.find((candidate) => candidate.kind === kind)
  if (!section) {
    throw new Error(`The portfolio view has no "${kind}" section.`)
  }
  return section
}
