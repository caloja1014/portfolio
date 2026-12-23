import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

export interface GameShellProps {
  backHref: string
  backLabel: string
  title: string
  /** Right side of the top bar: mode badge, locale, etc. */
  actions?: ReactNode
  /** A game's own table: overrides the site ground for the whole screen. */
  style?: CSSProperties
  /** Extra classes and a `data-theme` value for the root, for games with their own palettes. */
  className?: string
  theme?: string
  children: ReactNode
}

/**
 * The full-screen frame every board-game app lives in. It owns the whole
 * viewport (`100dvh`, so mobile browser chrome doesn't clip it) and has no
 * site header or page grid — a thin bar, then the game.
 */
export function GameShell({ backHref, backLabel, title, actions, style, className, theme, children }: GameShellProps) {
  return (
    <div
      className={`fixed inset-0 z-30 flex h-[100dvh] flex-col bg-bg text-ink ${className ?? ''}`}
      data-theme={theme}
      style={style}
    >
      <header className="flex shrink-0 items-center gap-2 border-b-2 px-3 py-2 font-mono text-meta lowercase" style={{ borderColor: 'color-mix(in srgb, currentColor 20%, transparent)' }}>
        <Link
          href={backHref}
          aria-label={backLabel}
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 text-inherit opacity-70 hover:opacity-100 sm:px-2"
        >
          <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">{backLabel}</span>
        </Link>
        <span className="hidden min-w-0 truncate font-semibold min-[380px]:inline">{title}</span>
        <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
