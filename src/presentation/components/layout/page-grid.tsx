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
  /**
   * Id of the element naming this section — the kicker. Without it a
   * `<section>` is an unlabelled region and a screen reader announces seven
   * identical landmarks.
   */
  labelledBy?: string
  className?: string
  children: ReactNode
}

/** One phase of the page, on the shared vertical beat. */
export function PageSection({ id, labelledBy, className, children }: PageSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('scroll-mt-header px-gutter py-section-y', className)}
    >
      {children}
    </section>
  )
}
