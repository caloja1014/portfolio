import type {
  CapabilityView,
  SectionView,
  UiCopyView,
} from '../../../application/dto/portfolio-view'
import { cn } from '../../lib/cn'
import { PageSection } from '../layout/page-grid'
import { Kicker } from '../primitives/kicker'

export interface CapabilitiesSectionProps {
  section: SectionView
  capabilities: readonly CapabilityView[]
  ui: UiCopyView
}

export function CapabilitiesSection({
  section,
  capabilities,
  ui,
}: CapabilitiesSectionProps) {
  const kickerId = `${section.id}-kicker`

  return (
    <PageSection id={section.id} labelledBy={kickerId}>
      <Kicker
        id={kickerId}
        phaseWord={ui.phaseLabel}
        phase={section.phase}
        label={section.kicker}
      />

      <div className="mt-7 grid border-t border-divider sm:grid-cols-2">
        {capabilities.map((capability, index) => (
          <article
            key={capability.id}
            className={cn(
              'border-b border-divider py-6',
              // The grid draws its own gutters: cells in the left column pad
              // right and rule right, cells in the right column pad left.
              index % 2 === 0 ? 'sm:border-r sm:pr-6' : 'sm:pl-6',
            )}
          >
            <h3 className="text-item">{capability.title}</h3>
            <p className="mt-1.5 text-body">{capability.description}</p>
          </article>
        ))}
      </div>
    </PageSection>
  )
}
