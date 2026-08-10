import type {
  MilestoneView,
  SectionView,
  UiCopyView,
} from '../../../application/dto/portfolio-view'
import { cn } from '../../lib/cn'
import { PageSection } from '../layout/page-grid'
import { Kicker } from '../primitives/kicker'

export interface TrajectorySectionProps {
  section: SectionView
  milestones: readonly MilestoneView[]
  ui: UiCopyView
}

export function TrajectorySection({ section, milestones, ui }: TrajectorySectionProps) {
  const kickerId = `${section.id}-kicker`

  return (
    <PageSection id={section.id} labelledBy={kickerId}>
      <Kicker
        id={kickerId}
        phaseWord={ui.phaseLabel}
        phase={section.phase}
        label={section.kicker}
      />

      <ol className="mt-7 flex flex-col border-l border-rule-accent pl-[26px]">
        {milestones.map((milestone, index) => (
          <li
            key={milestone.id}
            className={cn('relative', index === milestones.length - 1 ? 'pb-0' : 'pb-[30px]')}
          >
            {/* Centred on the rule: 9px wide, offset back past the 26px pad. */}
            <span
              aria-hidden="true"
              className={cn(
                'absolute -left-[31px] top-[7px] h-[9px] w-[9px]',
                milestone.current ? 'bg-accent-400' : 'bg-rule-accent',
              )}
            />
            <p className="font-mono text-meta lowercase text-ink-faint">
              {milestone.period} · {milestone.location}
            </p>
            <h3 className="mt-1 text-sub">
              {milestone.title} <span className="text-ink-secondary">· {milestone.organization}</span>
            </h3>
            {milestone.summary === null ? null : (
              <p className="mt-1 max-w-[72ch] text-[0.9375rem] leading-[1.6]">
                {milestone.summary}
              </p>
            )}
          </li>
        ))}
      </ol>
    </PageSection>
  )
}
