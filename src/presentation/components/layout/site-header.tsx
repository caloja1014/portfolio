import * as NavigationMenu from '@radix-ui/react-navigation-menu'

import type { NavItemView, UiCopyView } from '../../../application/dto/portfolio-view'
import type { Locale } from '../../../domain/shared/locale'
import { LocaleSwitch } from '../primitives/locale-switch'
import { MobileNav } from './mobile-nav'

export interface SiteHeaderProps {
  brand: string
  nav: readonly NavItemView[]
  ui: UiCopyView
  locale: Locale
}

export function SiteHeader({ brand, nav, ui, locale }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-[22px] border-b border-divider bg-veil px-gutter py-[13px] font-mono text-meta text-ink-muted backdrop-blur-[6px]">
      <span className="mr-auto lowercase text-ink">{brand}</span>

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

      <LocaleSwitch
        locales={ui.locales}
        current={locale}
        label={ui.localeGroupLabel}
        className="hidden md:inline-flex"
      />

      <MobileNav nav={nav} ui={ui} locale={locale} />
    </header>
  )
}
