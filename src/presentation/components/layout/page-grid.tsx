import type { ReactNode } from 'react'

import { cn } from '../../lib/cn'

/**
 * The blueprint's page frame: a ruled rail down the left, then the measure.
 * The rail collapses to nothing below `md`, where a 76px empty column would
 * be a quarter of the screen spent on a line.
 */
export function PageGrid({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-page grid-cols-page">
      <div aria-hidden="true" className="md:border-r md:border-rule" />
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export interface PageSectionProps {
  id?: string
  className?: string
  children: ReactNode
}

/** One phase of the page, on the shared vertical beat. */
export function PageSection({ id, className, children }: PageSectionProps) {
  return (
    <section
      id={id}
      className={cn('scroll-mt-header px-gutter py-section-y', className)}
    >
      {children}
    </section>
  )
}
