import * as Separator from '@radix-ui/react-separator'

import { cn } from '../../lib/cn'

export interface RuleProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

/**
 * A hairline in the grid. Decorative by default — these draw the blueprint's
 * structure, they do not separate content a screen reader needs announced.
 */
export function Rule({ orientation = 'horizontal', className }: RuleProps) {
  return (
    <Separator.Root
      decorative
      orientation={orientation}
      className={cn(
        'bg-divider',
        orientation === 'horizontal' ? 'h-px w-full' : 'w-px self-stretch',
        className,
      )}
    />
  )
}
