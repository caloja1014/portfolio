import * as Dialog from '@radix-ui/react-dialog'
import { Menu, X } from 'lucide-react'

import type { NavItemView, UiCopyView } from '../../../application/dto/portfolio-view'
import type { Locale } from '../../../domain/shared/locale'
import { LocaleSwitch } from '../primitives/locale-switch'
import { Rule } from '../primitives/rule'

export interface MobileNavProps {
  nav: readonly NavItemView[]
  ui: UiCopyView
  locale: Locale
}

/** The header nav below `md`, as a sheet off the right edge. */
export function MobileNav({ nav, ui, locale }: MobileNavProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={ui.openMenu}
        className="btn btn-ghost -mr-1 text-ink md:hidden"
      >
        <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="dialog-backdrop z-40 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out" />
        <Dialog.Content
          aria-describedby={undefined}
          className="dialog fixed right-0 top-0 z-50 flex h-full w-[min(320px,84vw)] flex-col gap-6 border-y-0 border-r-0 p-6 data-[state=open]:animate-slide-in-right data-[state=closed]:animate-slide-out-right"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-mono text-meta uppercase tracking-kicker text-ink-faint">
              {ui.menuTitle}
            </Dialog.Title>
            <Dialog.Close aria-label={ui.closeMenu} className="btn btn-ghost -mr-1 text-ink">
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
          </div>

          <Rule />

          <nav>
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.id}>
                  <Dialog.Close asChild>
                    <a
                      href={item.href}
                      className="flex items-baseline gap-3 py-3 font-mono text-base lowercase text-ink-secondary hover:text-ink"
                    >
                      <span className="text-ink-faint">{item.phase}</span>
                      {item.label}
                    </a>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto">
            <LocaleSwitch
              locales={ui.locales}
              current={locale}
              label={ui.localeGroupLabel}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
