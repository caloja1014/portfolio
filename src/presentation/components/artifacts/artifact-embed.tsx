import { cn } from '../../lib/cn'
import { CornerMarks } from '../primitives/corner-marks'
import { ARTIFACT_COMPONENTS } from './registry'

export interface ArtifactEmbedProps {
  /** The key into `ARTIFACT_COMPONENTS`, e.g. `"calculadora-credito"`. */
  component: string
  className?: string
}

/**
 * Frames a live artifact component the way the design system frames a card:
 * hairline border, registration marks at the corners, square — the system
 * does not round blueprint objects. The embed brings its own light-mode UI,
 * so it sits inside the frame as its own surface rather than trying to
 * inherit the site's ink ground.
 */
export function ArtifactEmbed({ component, className }: ArtifactEmbedProps) {
  const Component = ARTIFACT_COMPONENTS[component]
  if (Component === undefined) return null

  return (
    <div className={cn('blueprint border-frame', className)}>
      <CornerMarks />
      <Component />
    </div>
  )
}
