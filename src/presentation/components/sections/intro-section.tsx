import type {
  ProfileView,
  SectionView,
  StatView,
  UiCopyView,
} from '../../../application/dto/portfolio-view'
import { cn } from '../../lib/cn'
import { PageSection } from '../layout/page-grid'
import { Button } from '../primitives/button'
import { Kicker } from '../primitives/kicker'
import { Rule } from '../primitives/rule'

export interface IntroSectionProps {
  section: SectionView
  profile: ProfileView
  ui: UiCopyView
  /** The primary contact channel — a `mailto:`, not the contact anchor. */
  bookCallHref: string
}

export function IntroSection({ section, profile, ui, bookCallHref }: IntroSectionProps) {
  const kickerId = `${section.id}-kicker`

  return (
    <>
      <PageSection
        id={section.id}
        labelledBy={kickerId}
        className="pt-[calc(var(--section-y)+22px)]"
      >
        <Kicker
          id={kickerId}
          phaseWord={ui.phaseLabel}
          phase={section.phase}
          label={section.kicker}
        />

        {/* `[text-wrap:pretty]` rather than `text-pretty` — the utility
            arrived in Tailwind 3.4 and this project is on 3.2. */}
        <h1 className="mt-7 max-w-headline text-display [text-wrap:pretty]">
          {profile.headline}
        </h1>

        <div className="mt-6 flex max-w-prose flex-col gap-4 text-lead">
          {profile.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild variant="primary" size="lg" className="px-7">
            <a href={bookCallHref}>{ui.bookCall}</a>
          </Button>
          <Button asChild variant="secondary" size="lg" className="px-6">
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              {ui.downloadResume}
            </a>
          </Button>
          <p className="font-mono text-meta lowercase text-ink-faint sm:ml-2">
            {ui.statusPrefix}{' '}
            <span className="text-accent-400">{profile.availability.label}</span>
          </p>
        </div>
      </PageSection>

      <Rule />
      <StatsBand stats={profile.stats} />
      <Rule />
    </>
  )
}

/** The spec-sheet plate under the hero. */
function StatsBand({ stats }: { stats: readonly StatView[] }) {
  return (
    <div className="grid grid-cols-2 px-gutter font-mono text-meta text-ink-muted md:grid-cols-4">
      {stats.map((stat, index) => {
        const lastInMobileRow = index % 2 === 1
        const inLastMobileRow = index >= stats.length - 2

        return (
          <div
            key={stat.id}
            className={cn(
              'py-5 pr-6 md:pl-6',
              lastInMobileRow && 'pl-6',
              index === 0 && 'md:pl-0',
              !lastInMobileRow && 'border-r border-rule',
              !inLastMobileRow && 'border-b border-rule md:border-b-0',
              'md:border-r md:border-rule',
              index === stats.length - 1 && 'md:border-r-0',
            )}
          >
            <span className="block font-heading text-stat text-ink">{stat.value}</span>
            {stat.label}
          </div>
        )
      })}
    </div>
  )
}
