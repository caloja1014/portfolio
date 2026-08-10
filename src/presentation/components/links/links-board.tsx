import { ArrowUpRight } from 'lucide-react'

import type { ProfileLinkView } from '../../../application/dto/portfolio-view'
import { cn } from '../../lib/cn'
import { CornerMarks } from '../primitives/corner-marks'

const EXTERNAL_LINK_PROPS = { target: '_blank', rel: 'noreferrer' } as const

export interface LinksBoardProps {
  links: readonly ProfileLinkView[]
  className?: string
}

/**
 * The board itself: one blueprint object per destination, numbered in mono the
 * way the portfolio numbers its phases, so the page reads as part of the same
 * document rather than a widget dropped into it.
 */
export function LinksBoard({ links, className }: LinksBoardProps) {
  return (
    <ul className={cn('flex flex-col gap-5', className)}>
      {links.map((link, index) => (
        <li key={link.id}>
          <a
            href={link.href}
            {...(link.external ? EXTERNAL_LINK_PROPS : {})}
            className="blueprint group flex items-center gap-4 border-frame px-5 py-4 text-ink-secondary transition-colors hover:border-frame-accent hover:text-ink-secondary sm:gap-5 sm:px-6"
          >
            <CornerMarks />

            <span aria-hidden="true" className="font-mono text-meta text-ink-faint">
              {String(index + 1).padStart(2, '0')}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block font-heading text-[1.125rem] leading-tight text-ink transition-colors group-hover:text-accent-300 sm:text-item">
                {link.label}
              </span>
              {link.description === null ? null : (
                <span className="mt-1 block text-body">{link.description}</span>
              )}
            </span>

            {link.handle === null ? null : (
              <span className="hidden shrink-0 font-mono text-meta text-ink-muted sm:block">
                {link.handle}
              </span>
            )}

            <ArrowUpRight
              aria-hidden="true"
              size={18}
              strokeWidth={1.5}
              className="shrink-0 text-ink-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-400"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}
