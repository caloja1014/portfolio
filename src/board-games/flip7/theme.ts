import type { CSSProperties } from 'react'

/**
 * Flip 7's look, taken from the printed rulebooks: cream page, navy frames and
 * type, coral and teal callouts, parchment cards whose big numeral wears the
 * number's own color. Sampled from the Vengeance rulebook (p. 2). Scoped to
 * the game screens — the site's design tokens are untouched.
 */
export const NAVY = '#2a3071'
export const PAGE = '#fef8e0'
export const PAPER = '#f5ecce'
export const CORAL = '#d4664f'
export const TEAL = '#2a9d9b'
/** The score-modifier cards are orange-gold in the deck. */
export const MODIFIER = '#e9a54a'

export const TABLE: CSSProperties = { background: PAGE, color: NAVY }

/** The numeral color of each number card, 0–13. 0 is a rainbow card in the deck. */
export const NUMBER_COLORS: Readonly<Record<number, string>> = {
  0: '#c0398b',
  1: '#8b8b92',
  2: '#c9d13f',
  3: '#cd5362',
  4: '#4fb0a8',
  5: '#4fa447',
  6: '#9e518a',
  7: '#c07e75',
  8: '#97c96a',
  9: '#de9045',
  10: '#c73934',
  11: '#6f8fc4',
  12: '#6e6560',
  13: '#007fb8',
}

/** A stripe color per seat, so players are recognizable at a glance. */
export const SEAT_COLORS = [
  NUMBER_COLORS[10], NUMBER_COLORS[9], NUMBER_COLORS[2], NUMBER_COLORS[5],
  NUMBER_COLORS[4], NUMBER_COLORS[13], NUMBER_COLORS[11], NUMBER_COLORS[6],
  NUMBER_COLORS[3], NUMBER_COLORS[8], NUMBER_COLORS[7], NUMBER_COLORS[12],
] as const
