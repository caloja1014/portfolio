import { Slot, Slottable } from '@radix-ui/react-slot'
import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cn } from '../../lib/cn'
import { CornerMarks } from './corner-marks'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'md' | 'lg' | 'xl'

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
}

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: '',
  lg: 'px-7 py-[13px] text-[0.9375rem]',
  xl: 'px-[30px] py-[14px] text-base',
}

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  /**
   * Render as the child element instead of a `<button>` — the standard Radix
   * composition escape hatch, used here so a link can be a button without
   * nesting an `<a>` inside one.
   */
  asChild?: boolean
  /**
   * The blueprint registration marks. On by default for the primary variant:
   * the system's one solid object still reads as a drawn object.
   */
  marks?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'md', asChild = false, marks, className, children, ...props },
  ref,
) {
  const Component = asChild ? Slot : 'button'
  const showMarks = marks ?? variant === 'primary'

  return (
    <Component
      ref={ref}
      className={cn('btn', VARIANT_CLASS[variant], SIZE_CLASS[size], showMarks && 'blueprint', className)}
      {...props}
    >
      <Slottable>{children}</Slottable>
      {showMarks ? <CornerMarks /> : null}
    </Component>
  )
})
