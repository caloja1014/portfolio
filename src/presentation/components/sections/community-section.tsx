import type {
  CommunityView,
  SectionView,
  UiCopyView,
} from '../../../application/dto/portfolio-view'
import { PageSection } from '../layout/page-grid'
import { Kicker } from '../primitives/kicker'
import { Plate } from '../primitives/plate'

const HERO_SIZES = '(min-width: 1180px) 1056px, 100vw'
const GALLERY_SIZES = '(min-width: 1180px) 517px, (min-width: 640px) 46vw, 92vw'

export interface CommunitySectionProps {
  section: SectionView
  community: CommunityView
  ui: UiCopyView
}

export function CommunitySection({ section, community, ui }: CommunitySectionProps) {
  const kickerId = `${section.id}-kicker`

  return (
    <PageSection id={section.id} labelledBy={kickerId}>
      <Kicker
        id={kickerId}
        phaseWord={ui.phaseLabel}
        phase={section.phase}
        label={section.kicker}
      />

      <Plate
        className="mt-7"
        figure={community.hero}
        ratio={24 / 9}
        sizes={HERO_SIZES}
        brightness={0.85}
      />

      <div className="mt-9 grid gap-8 md:grid-cols-2 md:gap-11">
        <div>
          <h2 className="text-heading">{community.organization}</h2>
          <div className="mt-3.5 flex flex-col gap-3.5 text-base leading-[1.6]">
            {community.narrative.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <dl className="flex flex-col font-mono text-[0.8125rem] text-ink-secondary">
          {community.facts.map((fact, index) => (
            <div
              key={fact.id}
              className={
                index === community.facts.length - 1
                  ? 'flex gap-4 border-y border-divider py-3.5'
                  : 'flex gap-4 border-t border-divider py-3.5'
              }
            >
              <dt className="w-[110px] shrink-0 lowercase text-ink-faint">{fact.label}</dt>
              <dd className="min-w-0">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2">
        {community.gallery.map((figure) => (
          <Plate
            key={figure.id}
            figure={figure}
            ratio={3 / 2}
            sizes={GALLERY_SIZES}
            brightness={0.85}
          />
        ))}
      </div>
    </PageSection>
  )
}
