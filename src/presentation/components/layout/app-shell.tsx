import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

export interface AppShellProps {
  backHref: string
  backLabel: string
  title: string
  /**
   * `h1` makes the bar's title the page's heading and keeps it visible at
   * every width (artifacts). The default is a plain label that gives way on
   * the narrowest phones (games, whose screens carry their own heading).
   */
  titleTag?: 'span' | 'h1'
  /** Right side of the top bar: mode badge, locale switch, etc. */
  actions?: ReactNode
  /** An app's own ground: overrides the site's for the whole screen. */
  style?: CSSProperties
  /** Extra classes and a `data-theme` value for the root, for apps with their own palettes. */
  className?: string
  theme?: string
  /**
   * Whether `main` scrolls. Turn it off when the content lays out its own
   * scroll regions (a tool beside a side panel).
   */
  scroll?: boolean
  children: ReactNode
}

/**
 * The full-screen frame every app on the site lives in — board games and
 * artifacts alike. It owns the whole viewport (`100dvh`, so mobile browser
 * chrome doesn't clip it) and has no site header or page grid: a thin bar,
 * then the app.
 */
export function AppShell({
  backHref,
  backLabel,
  title,
  titleTag = 'span',
  actions,
  style,
  className,
  theme,
  scroll = true,
  children,
}: AppShellProps) {
  const Title = titleTag
  return (
    <div
      className={`fixed inset-0 z-30 flex h-[100dvh] flex-col bg-bg text-ink ${className ?? ''}`}
      data-theme={theme}
      style={style}
    >
      <header
        className="flex shrink-0 items-center gap-2 border-b-2 px-3 py-2 font-mono text-meta lowercase"
        style={{ borderColor: 'color-mix(in srgb, currentColor 20%, transparent)' }}
      >
        <Link
          href={backHref}
          aria-label={backLabel}
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 text-inherit opacity-70 hover:opacity-100 sm:px-2"
        >
          <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.5} />
          <span className="hidden sm:inline">{backLabel}</span>
        </Link>
        <Title
          className={
            titleTag === 'h1'
              ? 'm-0 min-w-0 truncate font-mono text-meta font-semibold normal-case text-inherit'
              : 'hidden min-w-0 truncate font-semibold min-[380px]:inline'
          }
        >
          {title}
        </Title>
        <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>
      </header>
      <main className={scroll ? 'min-h-0 flex-1 overflow-y-auto' : 'min-h-0 flex-1 overflow-hidden'}>
        {children}
      </main>
    </div>
  )
}
