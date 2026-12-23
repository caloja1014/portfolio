/**
 * Flip 7 scoring, as pure functions. No React, no storage — the UI feeds
 * entries in and reads deltas out.
 *
 * Rules encoded here (the rulebooks and community trackers disagree on the
 * Vengeance details, so these are the choices this app makes):
 *  - Normal: number cards + modifiers, +15 for a Flip 7, bust = 0, never < 0.
 *  - Vengeance: adds ÷2 (rounded up), The Zero (round = 0 unless Flip 7), and
 *    on a Flip 7 you may take +15 or subtract 15 from another player. Round
 *    scores may go negative.
 */
export type Mode = 'normal' | 'vengeance'

export const FLIP_7_BONUS = 15
export const DEFAULT_TARGET = 200

export interface Player {
  readonly id: string
  readonly name: string
}

export interface Entry {
  busted: boolean
  /** Sum of the number cards in the player's row. */
  cards: number
  /** Net of modifier cards (+2…+10, negatives). */
  bonus: number
  halve: boolean
  zero: boolean
  flip7: boolean
  /** Vengeance Flip 7: the player to dock 15 from instead of scoring it. */
  stealFrom: string | null
}

export interface Round {
  readonly deltas: Readonly<Record<string, number>>
}

export interface Game {
  readonly mode: Mode
  readonly target: number
  readonly players: readonly Player[]
  readonly rounds: readonly Round[]
}

export function emptyEntry(): Entry {
  return { busted: false, cards: 0, bonus: 0, halve: false, zero: false, flip7: false, stealFrom: null }
}

/** What an entry scores for its own player, before any steal lands on others. */
export function scoreEntry(entry: Entry, mode: Mode): number {
  if (entry.busted) return 0
  const vengeance = mode === 'vengeance'
  let score = entry.cards
  if (vengeance && entry.halve) score = Math.ceil(score / 2)
  score += entry.bonus
  if (vengeance && entry.zero && !entry.flip7) score = 0
  if (entry.flip7 && !(vengeance && entry.stealFrom !== null)) score += FLIP_7_BONUS
  return vengeance ? score : Math.max(0, score)
}

export function roundDeltas(
  players: readonly Player[],
  entries: Readonly<Record<string, Entry>>,
  mode: Mode,
): Record<string, number> {
  const deltas: Record<string, number> = {}
  for (const p of players) deltas[p.id] = 0
  for (const p of players) {
    const entry = entries[p.id]
    if (entry === undefined) continue
    deltas[p.id] = (deltas[p.id] ?? 0) + scoreEntry(entry, mode)
    if (mode === 'vengeance' && entry.flip7 && !entry.busted && entry.stealFrom !== null) {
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
