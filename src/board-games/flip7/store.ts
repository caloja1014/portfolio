import type { Game, Mode, Player } from './model'
import { DEFAULT_TARGET } from './model'

/** Everything persisted for Flip 7, under one versioned key. */
export interface Flip7Store {
  readonly version: 1
  /** Names remembered between games, so a rematch is two taps. */
  readonly roster: readonly string[]
  readonly lastMode: Mode
  readonly lastBrutal?: boolean
  readonly game: Game | null
}

export const STORE_KEY = 'board-games:flip7:v1'

export const EMPTY_STORE: Flip7Store = { version: 1, roster: [], lastMode: 'normal', game: null }

export function isStore(v: unknown): v is Flip7Store {
  if (typeof v !== 'object' || v === null) return false
  const s = v as Partial<Flip7Store>
  return s.version === 1 && Array.isArray(s.roster) && (s.lastMode === 'normal' || s.lastMode === 'vengeance')
}

export function newGame(
  mode: Mode,
  brutal: boolean,
  names: readonly string[],
  target = DEFAULT_TARGET,
): Game {
  const players: Player[] = names.map((name, i) => ({ id: `p${i + 1}`, name }))
  return { mode, brutal: mode === 'vengeance' && brutal, target, players, rounds: [] }
}
