import { cn } from '../../lib/cn'

export interface KickerProps {
  /** Referenced by the section's `aria-labelledby` — this is its name. */
  id?: string
  /** The word for "phase" in the active locale. */
  phaseWord: string
  /** Already zero-padded by the mapper. */
  phase: string
  label: string
  className?: string
}

/** The mono line that opens every phase: `PHASE 02 — SELECTED WORK`. */
export function Kicker({ id, phaseWord, phase, label, className }: KickerProps) {
  return (
    <p
      id={id}
      className={cn(
        'font-mono text-meta uppercase tracking-kicker text-ink-faint',
        className,
      )}
    >
      {phaseWord} {phase} — {label}
    </p>
  )
}
