import type {
  ProjectView,
  SectionView,
  UiCopyView,
} from '../../../application/dto/portfolio-view'
import { cn } from '../../lib/cn'
import { PageSection } from '../layout/page-grid'
import { CornerMarks } from '../primitives/corner-marks'
import { Kicker } from '../primitives/kicker'
import { Plate } from '../primitives/plate'
import { Tag, TagRow } from '../primitives/tag'

const GALLERY_SIZES = '(min-width: 1180px) 330px, (min-width: 640px) 30vw, 92vw'

export interface WorkSectionProps {
  section: SectionView
  projects: readonly ProjectView[]
  ui: UiCopyView
}

export function WorkSection({ section, projects, ui }: WorkSectionProps) {
  const kickerId = `${section.id}-kicker`

  return (
    <PageSection id={section.id} labelledBy={kickerId}>
      <Kicker
        id={kickerId}
        phaseWord={ui.phaseLabel}
        phase={section.phase}
        label={section.kicker}
      />

      <div className="mt-7 flex flex-col gap-5">
        {projects.map((project) => (
          <WorkEntry key={project.id} project={project} ui={ui} />
        ))}
      </div>
    </PageSection>
  )
}

function WorkEntry({ project, ui }: { project: ProjectView; ui: UiCopyView }) {
  return (
    <article
      className={cn(
        'blueprint p-5 sm:p-[26px]',
        project.featured ? 'border-frame-accent' : 'border-frame',
      )}
    >
      <CornerMarks />

      <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 font-mono text-meta-sm lowercase text-ink-muted">
        <span>{project.client}</span>
        {project.period === null ? null : <span>{project.period}</span>}
        <span className="ml-auto text-accent-400">
          {ui.statusPrefix} {project.statusLabel}
        </span>
      </div>

      <h3 className="mt-2.5 text-card">{project.title}</h3>

      {project.gallery.length === 0 ? null : (
        <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
          {project.gallery.map((figure) => (
            <Plate key={figure.id} figure={figure} ratio={4 / 3} sizes={GALLERY_SIZES} />
          ))}
        </div>
      )}

      <div className="mt-4 flex max-w-wide flex-col gap-3 text-body">
        {project.summary.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>

      <TagRow className="mt-4">
        {project.tags.map((tag) => (
          <Tag key={tag.id} emphasis={tag.emphasis}>
            {tag.label}
          </Tag>
        ))}
      </TagRow>
    </article>
  )
}
