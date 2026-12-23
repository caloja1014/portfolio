import type { CSSProperties } from 'react'

/**
 * Flip 7's look, taken from the printed rulebooks: cream page, navy frames and
 * type, coral and teal callouts, parchment cards whose big numeral wears the
 * number's own color. Sampled from the Vengeance rulebook (p. 2). Scoped to
 * the game screens — the site's design tokens are untouched.
 */
/* Semantic roles resolve to CSS variables so one tree serves both themes. */
export const NAVY = 'var(--f7-ink)'
export const PAGE = 'var(--f7-page)'
export const PAPER = 'var(--f7-paper)'
export const CORAL = 'var(--f7-coral)'
export const TEAL = 'var(--f7-teal)'
/** The score-modifier cards are orange-gold in the deck. */
export const MODIFIER = 'var(--f7-modifier)'

/** Fixed (theme-independent) ink and light, for text sitting on a filled card color. */
export const CARD_DARK = '#2a3071'
export const CARD_LIGHT = '#fef8e0'

export const TABLE: CSSProperties = { background: PAGE, color: NAVY }

/** `ink(0.3)` → the theme's ink at 30% opacity, for hairlines and tints. */
export const ink = (alpha: number) => `rgb(var(--f7-ink-rgb) / ${alpha})`
export const page = (alpha: number) => `rgb(var(--f7-page-rgb) / ${alpha})`

const LIGHT = `--f7-page:#fef8e0;--f7-page-rgb:254 248 224;--f7-paper:#f5ecce;--f7-ink:#2a3071;--f7-ink-rgb:42 48 113;--f7-coral:#d4664f;--f7-teal:#2a9d9b;--f7-modifier:#e9a54a;color-scheme:light;`
const DARK = `--f7-page:#11132e;--f7-page-rgb:17 19 46;--f7-paper:#1e224e;--f7-ink:#fef8e0;--f7-ink-rgb:254 248 224;--f7-coral:#ee8a74;--f7-teal:#3dbdb8;--f7-modifier:#e9a54a;color-scheme:dark;`

/**
 * The two palettes. Light is the printed rulebook; dark keeps the same roles
 * on a deep navy table with cream ink. `data-theme="system"` follows the OS;
 * "light"/"dark" are the user's explicit choice.
 */
export const THEME_CSS =
  `.f7-root{${LIGHT}}` +
  `@media (prefers-color-scheme:dark){.f7-root:not([data-theme="light"]){${DARK}}}` +
  `.f7-root[data-theme="dark"]{${DARK}}` +
  // A returning player has a saved game: keep the (server-rendered) setup screen
  // from flashing before hydration swaps in their board. Crawlers and new
  // players never have the flag, so they always get the full page.
  `html[data-f7-saved] .f7-setup{visibility:hidden}`

/**
 * Runs before first paint. Mirrors `isStore` + "has a game" from `store.ts`;
 * if storage is blocked or the value is odd, it does nothing and the setup
 * simply shows.
 */
export const SAVED_GAME_SCRIPT = `try{var s=JSON.parse(localStorage.getItem('board-games:flip7:v1')||'null');if(s&&s.version===1&&Array.isArray(s.roster)&&s.game)document.documentElement.setAttribute('data-f7-saved','')}catch(e){}`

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
