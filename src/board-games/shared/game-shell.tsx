import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

export interface GameShellProps {
  backHref: string
  backLabel: string
  title: string
  /** Right side of the top bar: mode badge, locale, etc. */
  actions?: ReactNode
  children: ReactNode
}

/**
 * The full-screen frame every board-game app lives in. It owns the whole
 * viewport (`100dvh`, so mobile browser chrome doesn't clip it) and has no
 * site header or page grid — a thin bar, then the game.
 */
export function GameShell({ backHref, backLabel, title, actions, children }: GameShellProps) {
  return (
    <div className="fixed inset-0 z-30 flex h-[100dvh] flex-col bg-bg text-ink">
      <header className="flex shrink-0 items-center gap-4 border-b border-divider bg-veil px-4 py-3 font-mono text-meta lowercase text-ink-muted">
        <Link href={backHref} className="inline-flex items-center gap-2 hover:text-ink">
          <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">{backLabel}</span>
        </Link>
        <span className="mr-auto text-ink">{title}</span>
        {actions}
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
