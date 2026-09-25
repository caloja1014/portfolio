import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

import type { ArtifactCardView } from '../../../application/dto/artifact-view'
import { cn } from '../../lib/cn'
import { CornerMarks } from '../primitives/corner-marks'
import { Tag, TagRow } from '../primitives/tag'

export interface ArtifactsGridProps {
  artifacts: readonly ArtifactCardView[]
  className?: string
}

/**
 * One blueprint card per artifact, linking to its own indexable page rather
 * than out to claude.ai — the same "numbered document" language as the work
 * section, but each entry is a destination in its own right.
 */
export function ArtifactsGrid({ artifacts, className }: ArtifactsGridProps) {
  return (
    <div className={cn('grid gap-5 sm:grid-cols-2', className)}>
      {artifacts.map((artifact) => (
        <Link
          key={artifact.id}
          href={artifact.href}
          className={cn(
            'blueprint group flex flex-col gap-3 p-5 text-ink-secondary transition-colors hover:border-frame-accent sm:p-6',
            artifact.featured ? 'border-frame-accent' : 'border-frame',
          )}
        >
          <CornerMarks />

          <div className="flex items-center justify-between gap-3 font-mono text-meta-sm lowercase text-ink-muted">
            <span>{artifact.kindLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              className="shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-400"
            />
          </div>

          <h3 className="font-heading text-card text-ink transition-colors group-hover:text-accent-300">
            {artifact.title}
          </h3>

          <p className="text-body">{artifact.summary}</p>

          <TagRow className="mt-auto pt-1">
            {artifact.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagRow>
        </Link>
      ))}
    </div>
  )
}
