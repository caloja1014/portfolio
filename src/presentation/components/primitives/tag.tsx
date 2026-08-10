import type { TagEmphasis } from '../../../domain/entities/work'
import { cn } from '../../lib/cn'

const EMPHASIS_CLASS: Record<TagEmphasis, string> = {
  default: 'tag-spec',
  highlight: 'tag-highlight',
}

export interface TagProps {
  emphasis?: TagEmphasis
  className?: string
  children: React.ReactNode
}

export function Tag({ emphasis = 'default', className, children }: TagProps) {
  return <span className={cn('tag', EMPHASIS_CLASS[emphasis], className)}>{children}</span>
}

/** The row of tags under a work entry. */
export function TagRow({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('flex flex-wrap gap-2', className)}>{children}</div>
}
