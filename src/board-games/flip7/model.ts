/**
 * Flip 7 scoring, as pure functions. No React, no storage — the UI feeds
 * entries in and reads deltas out. Rules follow the official rulebooks
 * (Flip 7 ed. 3.1, Flip 7 With a Vengeance ed. 1):
 *  - Normal: number cards, ×2 if held, + additive modifiers, +15 for a Flip 7.
 *  - Vengeance: number cards, ÷2 (round down), − subtractive modifiers (floor
 *    at 0), +15 for a Flip 7. The Zero makes the round 0 unless Flip 7.
 *  - Brutal (a Vengeance option): round scores may go below zero, and a Flip 7
 *    may take +15 or subtract 15 from another player instead.
 * A bust always scores 0.
 */
export type Mode = 'normal' | 'vengeance'

export const FLIP_7_BONUS = 15
export const DEFAULT_TARGET = 200

export interface Player {
  readonly id: string
  readonly name: string
}

/**
 * What one player holds at the end of a round, as the cards themselves. The
 * score is derived from these, never typed in.
 */
export interface Entry {
  busted: boolean
  /** Number cards in the line. Only Lucky 13 may appear twice (Vengeance). */
  numbers: number[]
  /** Additive modifier cards: +2…+10 in Normal, −2…−10 in Vengeance. */
  mods: number[]
  /** The ×2 card (Normal). */
  double: boolean
  /** The ÷2 card (Vengeance). */
  halve: boolean
  /** Brutal Flip 7: the player to dock 15 from instead of scoring it. */
  stealFrom: string | null
}

export const NORMAL_NUMBERS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const
export const VENGEANCE_NUMBERS = [...NORMAL_NUMBERS, 13] as const
export const NORMAL_MODS = [2, 4, 6, 8, 10] as const
export const VENGEANCE_MODS = [-2, -4, -6, -8, -10] as const

/** Seven different Number cards ends the round and scores the bonus. */
export function isFlip7(entry: Entry): boolean {
  return !entry.busted && new Set(entry.numbers).size >= 7
}

export interface Round {
  readonly deltas: Readonly<Record<string, number>>
}

export interface Game {
  readonly mode: Mode
  /** Vengeance only. Absent in games saved before the option existed. */
  readonly brutal?: boolean
  readonly target: number
  readonly players: readonly Player[]
  readonly rounds: readonly Round[]
}

export function emptyEntry(): Entry {
  return { busted: false, numbers: [], mods: [], double: false, halve: false, stealFrom: null }
}

/** What an entry scores for its own player, before any steal lands on others. */
export function scoreEntry(entry: Entry, mode: Mode, brutal = false): number {
  if (entry.busted) return 0
  const vengeance = mode === 'vengeance'
  const flip7 = isFlip7(entry)
  const steals = vengeance && brutal && flip7 && entry.stealFrom !== null
  let score = entry.numbers.reduce((a, n) => a + n, 0)
  if (!vengeance && entry.double) score *= 2
  if (vengeance && entry.halve) score = Math.floor(score / 2)
  score += entry.mods.reduce((a, n) => a + n, 0)
  if (!brutal) score = Math.max(0, score)
  // The Zero is the 0 card in a Vengeance deck: the round is worth nothing
  // unless it completes a Flip 7.
  if (vengeance && entry.numbers.includes(0) && !flip7) score = 0
  if (flip7 && !steals) score += FLIP_7_BONUS
  return score
}

export function roundDeltas(
  players: readonly Player[],
  entries: Readonly<Record<string, Entry>>,
  mode: Mode,
  brutal = false,
): Record<string, number> {
  const deltas: Record<string, number> = {}
  for (const p of players) deltas[p.id] = 0
  for (const p of players) {
    const entry = entries[p.id]
    if (entry === undefined) continue
    deltas[p.id] = (deltas[p.id] ?? 0) + scoreEntry(entry, mode, brutal)
    if (mode === 'vengeance' && brutal && isFlip7(entry) && entry.stealFrom !== null) {
      const victim = entry.stealFrom
      if (victim in deltas) deltas[victim] = (deltas[victim] ?? 0) - FLIP_7_BONUS
    }
  }
  return deltas
}

export function totals(game: Game): Record<string, number> {
  const out: Record<string, number> = {}
  for (const p of game.players) out[p.id] = 0
  for (const r of game.rounds) {
    for (const p of game.players) out[p.id] = (out[p.id] ?? 0) + (r.deltas[p.id] ?? 0)
  }
  return out
}

/**
 * The winners once the race is over: someone has reached the target and the
 * top score is not tied. A tie at the top means another round.
 */
export function winner(game: Game): Player | null {
  const t = totals(game)
  const top = Math.max(...game.players.map((p) => t[p.id] ?? 0))
  if (top < game.target) return null
  const leaders = game.players.filter((p) => (t[p.id] ?? 0) === top)
  return leaders.length === 1 ? (leaders[0] ?? null) : null
}
