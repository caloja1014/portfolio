import * as ToggleGroup from '@radix-ui/react-toggle-group'
import { useRouter } from 'next/router'

import type { LocaleOptionView } from '../../../application/dto/portfolio-view'
import { isLocale, type Locale } from '../../../domain/shared/locale'
import { cn } from '../../lib/cn'

export interface LocaleSwitchProps {
  locales: readonly LocaleOptionView[]
  current: Locale
  label: string
  className?: string
}

/**
 * The `en | es` cell in the header.
 *
 * A single-select toggle group is the honest control here: the options are
 * mutually exclusive and Radix gives it radio-group semantics plus roving
 * focus. Crawlers reach the other locale through the `hreflang` alternates
 * the page emits, not through this widget.
 */
export function LocaleSwitch({ locales, current, label, className }: LocaleSwitchProps) {
  const router = useRouter()

  const goTo = (next: string) => {
    // Radix reports "" when the active item is pressed again; ignore it so the
    // switch can never end up with no locale selected.
    if (!isLocale(next) || next === current) return
    void router.push({ pathname: router.pathname, query: router.query }, router.asPath, {
      locale: next,
      scroll: false,
    })
  }

  return (
    <ToggleGroup.Root
      type="single"
      value={current}
      onValueChange={goTo}
      aria-label={label}
      className={cn('seg', className)}
    >
      {locales.map((option) => (
        <ToggleGroup.Item
          key={option.locale}
          value={option.locale}
          aria-label={option.name}
          className="seg-item"
        >
          {option.code}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  )
}
