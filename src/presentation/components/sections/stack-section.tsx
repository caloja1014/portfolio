import type {
  SectionView,
  StackGroupView,
  UiCopyView,
} from '../../../application/dto/portfolio-view'
import { PageSection } from '../layout/page-grid'
import { Kicker } from '../primitives/kicker'

export interface StackSectionProps {
  section: SectionView
  stack: readonly StackGroupView[]
  ui: UiCopyView
}

export function StackSection({ section, stack, ui }: StackSectionProps) {
  const kickerId = `${section.id}-kicker`

  return (
    <PageSection id={section.id} labelledBy={kickerId}>
      <Kicker
        id={kickerId}
        phaseWord={ui.phaseLabel}
        phase={section.phase}
        label={section.kicker}
      />

      <dl className="mt-6 font-mono text-[0.875rem] leading-[2.1] text-ink-muted">
        {stack.map((group, index) => (
          <div key={group.id} className="flex gap-2 sm:gap-3">
            <span aria-hidden="true" className="shrink-0">
              {index === stack.length - 1 ? '└──' : '├──'}
            </span>
            <dt className="w-[4.5rem] shrink-0 lowercase sm:w-[6rem]">{group.label}</dt>
            <dd className="min-w-0 text-ink-secondary">{group.entries.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </PageSection>
  )
}
