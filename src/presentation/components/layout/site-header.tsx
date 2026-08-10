import * as NavigationMenu from '@radix-ui/react-navigation-menu'
import Link from 'next/link'

import type { NavItemView, UiCopyView } from '../../../application/dto/portfolio-view'
import type { Locale } from '../../../domain/shared/locale'
import { LocaleSwitch } from '../primitives/locale-switch'
import { MobileNav } from './mobile-nav'

export interface SiteHeaderProps {
  brand: string
  /**
   * Makes the brand a link. Omitted on the home page, where it would point at
   * the page you are already on.
   */
  brandHref?: string
  /**
   * The phase anchors. Standalone pages such as `/links` have no phases, so
   * they pass nothing and the header collapses to brand + locale.
   */
  nav?: readonly NavItemView[]
  ui: UiCopyView
  locale: Locale
}

export function SiteHeader({ brand, brandHref, nav, ui, locale }: SiteHeaderProps) {
  const hasNav = nav !== undefined && nav.length > 0

  return (
    <header className="sticky top-0 z-20 flex items-center gap-[22px] border-b border-divider bg-veil px-gutter py-[13px] font-mono text-meta text-ink-muted backdrop-blur-[6px]">
      {brandHref === undefined ? (
        <span className="mr-auto lowercase text-ink">{brand}</span>
      ) : (
        <Link href={brandHref} className="mr-auto lowercase text-ink hover:text-accent-300">
          {brand}
        </Link>
      )}

      {hasNav ? (
        <NavigationMenu.Root className="hidden md:block">
          <NavigationMenu.List className="flex items-center gap-[22px]">
            {nav.map((item) => (
              <NavigationMenu.Item key={item.id}>
                <NavigationMenu.Link asChild>
                  <a href={item.href} className="lowercase text-ink-muted hover:text-ink">
                    {item.phase} {item.label}
                  </a>
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu.Root>
      ) : null}

      <LocaleSwitch
        locales={ui.locales}
        current={locale}
        label={ui.localeGroupLabel}
        className={hasNav ? 'hidden md:inline-flex' : undefined}
      />

      {hasNav ? <MobileNav nav={nav} ui={ui} locale={locale} /> : null}
    </header>
  )
}
