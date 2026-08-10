import * as AspectRatio from '@radix-ui/react-aspect-ratio'
import Image from 'next/image'

import type { FigureView } from '../../../application/dto/portfolio-view'
import { cn } from '../../lib/cn'
import { CornerMarks } from './corner-marks'

export interface PlateProps {
  figure: FigureView
  /** Width over height, e.g. `4 / 3`. */
  ratio: number
  /** The `sizes` hint for the responsive srcset — always pass a real one. */
  sizes: string
  /** Preload it if it is the largest contentful paint candidate. */
  preload?: boolean
  /** The duotone's exposure; the wide plates in the design sit a touch darker. */
  brightness?: number
  className?: string
}

/**
 * A photograph as the design system treats one: cropped square, hairline
 * framed, registration marks at the corners, desaturated and washed into the
 * steel accent by the `.duotone` wrapper.
 */
export function Plate({
  figure,
  ratio,
  sizes,
  preload = false,
  brightness,
  className,
}: PlateProps) {
  const { image, caption } = figure

  return (
    <figure className={cn('flex flex-col gap-2', className)}>
      <AspectRatio.Root ratio={ratio}>
        <div
          className="blueprint duotone h-full w-full border-frame"
          style={brightness === undefined ? undefined : { '--duotone-brightness': brightness } as React.CSSProperties}
        >
          <CornerMarks />
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            preload={preload}
            style={{ objectPosition: image.objectPosition }}
          />
        </div>
      </AspectRatio.Root>
      {caption === null ? null : (
        <figcaption className="font-mono text-micro lowercase text-ink-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
