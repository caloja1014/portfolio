import { Check, Moon, Plus, Sun, Trash2, Undo2, X } from 'lucide-react'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'

import { toLocale } from '../../domain/shared/locale'
import { cn } from '../../presentation/lib/cn'
import { AppShell } from '../../presentation/components/layout/app-shell'
import { useLocalState } from '../shared/use-local-state'
import { FLIP7_COPY, type Flip7Copy } from './copy'
import {
  DEFAULT_TARGET,
  type Entry,
  FLIP_7_BONUS,
  type Game,
  type Mode,
  NORMAL_MODS,
  NORMAL_NUMBERS,
  VENGEANCE_MODS,
  VENGEANCE_NUMBERS,
  emptyEntry,
  isFlip7,
  roundDeltas,
  totals,
  winner,
} from './model'
import { EMPTY_STORE, STORE_KEY, type Flip7Store, isStore, newGame } from './store'
import {
  CARD_DARK,
  CARD_LIGHT,
  CORAL,
  MODIFIER,
  NAVY,
  NUMBER_COLORS,
  PAGE,
  PAPER,
  SEAT_COLORS,
  TABLE,
  TEAL,
  ink,
  page,
} from './theme'

const MAX_PLAYERS = 18
const seatColor = (i: number) => SEAT_COLORS[i % SEAT_COLORS.length] ?? CORAL

type ThemeChoice = 'system' | 'light' | 'dark'
const THEME_KEY = 'board-games:theme'
const isThemeChoice = (v: unknown): v is ThemeChoice => v === 'system' || v === 'light' || v === 'dark'

const DARK_QUERY = '(prefers-color-scheme: dark)'
function subscribeSystemDark(notify: () => void) {
  const mq = window.matchMedia(DARK_QUERY)
  mq.addEventListener('change', notify)
  return () => mq.removeEventListener('change', notify)
}

export function Flip7App() {
  const router = useRouter()
  const copy = FLIP7_COPY[toLocale(router.locale)]
  const [themeChoice, setThemeChoice] = useLocalState<ThemeChoice>(THEME_KEY, 'system', isThemeChoice)
  const systemDark = useSyncExternalStore(
    subscribeSystemDark,
    () => window.matchMedia(DARK_QUERY).matches,
    () => false,
  )
  const dark = themeChoice === 'dark' || (themeChoice === 'system' && systemDark)
  const [store, setStore, ready] = useLocalState<Flip7Store>(STORE_KEY, EMPTY_STORE, isStore)

  const startGame = (mode: Mode, brutal: boolean, names: string[], target: number) =>
    setStore({
      ...store,
      roster: names,
      lastMode: mode,
      lastBrutal: brutal,
      game: newGame(mode, brutal, names, target),
    })
  const setGame = (game: Game | null) => setStore((s) => ({ ...s, game }))

  const game = store.game

  return (
    <AppShell
      backHref="/board-games"
      backLabel={copy.back}
      title={`${copy.title} · ${copy.tagline}`}
      style={TABLE}
      className="f7-root"
      theme={themeChoice}
      actions={
        <>
          {game === null ? null : (
            <span className="shrink-0 whitespace-nowrap rounded-full px-3 py-0.5 font-semibold" style={{ background: NAVY, color: PAGE }}>
              {copy.modes[game.mode].name}
              {game.brutal === true ? ` · ${copy.brutal.name}` : ''}
            </span>
          )}
          <button
            type="button"
            onClick={() => setThemeChoice(dark ? 'light' : 'dark')}
            aria-label={dark ? copy.theme.toLight : copy.theme.toDark}
            title={dark ? copy.theme.toLight : copy.theme.toDark}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full opacity-80 hover:opacity-100"
            style={{ border: `2px solid ${ink(0.35)}` }}
          >
            {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
        </>
      }
    >
      {game === null ? (
        // Keyed on `ready` so the form re-initialises from the loaded roster.
        <Setup key={String(ready)} copy={copy} store={store} onStart={startGame} />
      ) : (
        <Board key={game.players.map((p) => p.id).join()} copy={copy} game={game} onChange={setGame} />
      )}
    </AppShell>
  )
}

/* ───────────────────────────── shared bits ───────────────────────────── */

function CardFace({
  children,
  className,
  style,
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      className={cn('rounded-2xl border-[3px] shadow-[0_3px_0_rgb(var(--f7-ink-rgb)/0.35)]', className)}
      style={{ background: PAPER, color: NAVY, borderColor: NAVY, ...style }}
    >
      {children}
    </div>
  )
}

const label = 'font-mono text-meta lowercase tracking-wide'

/* ───────────────────────────── setup ───────────────────────────── */

function Setup({
  copy,
  store,
  onStart,
}: {
  copy: Flip7Copy
  store: Flip7Store
  onStart: (mode: Mode, brutal: boolean, names: string[], target: number) => void
}) {
  const [mode, setMode] = useState<Mode>(store.lastMode)
  const [brutal, setBrutal] = useState(store.lastBrutal ?? false)
  const [names, setNames] = useState<string[]>(store.roster.length >= 2 ? [...store.roster] : ['', ''])
  const [target, setTarget] = useState(DEFAULT_TARGET)

  const cleaned = names.map((n) => n.trim()).filter((n) => n !== '')
  const canStart = cleaned.length >= 2

  return (
    <div className="f7-setup mx-auto flex min-h-full w-full max-w-2xl flex-col gap-8 px-5 py-8">
      <div className="text-center">
        <h1 className="font-heading text-[3.5rem] font-bold leading-none" style={{ color: NAVY }}>
          Flip <span className="rounded-lg px-2" style={{ background: CORAL, color: PAGE }}>7</span>
        </h1>
      </div>

      <section aria-labelledby="mode-h">
        <h2 id="mode-h" className={cn(label, 'text-inherit opacity-70')}>
          {copy.setup.mode}
        </h2>
        <div role="radiogroup" aria-labelledby="mode-h" className="mt-3 grid gap-3 sm:grid-cols-2">
          {(['normal', 'vengeance'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={cn(
                'rounded-2xl border-2 p-4 text-left transition',
                mode === m ? 'scale-[1.02]' : 'opacity-70 hover:opacity-100',
              )}
              style={{
                background: PAPER,
                color: NAVY,
                borderColor: mode === m ? NAVY : 'rgb(var(--f7-ink-rgb)/0.25)',
                boxShadow: mode === m ? `0 0 0 3px ${CORAL}` : undefined,
              }}
            >
              <span className="block font-heading text-[1.5rem] font-bold">{copy.modes[m].name}</span>
              <span className="mt-1 block text-body opacity-75">
                {copy.modes[m].blurb}
              </span>
            </button>
          ))}
        </div>
        {mode === 'vengeance' ? (
          <button
            type="button"
            aria-pressed={brutal}
            onClick={() => setBrutal(!brutal)}
            className="mt-3 flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition"
            style={{
              background: brutal ? CORAL : 'rgb(var(--f7-ink-rgb)/0.06)',
              color: brutal ? PAGE : NAVY,
              borderColor: brutal ? NAVY : 'rgb(var(--f7-ink-rgb)/0.25)',
            }}
          >
            <span className="min-w-0 flex-1">
              <span className="block font-heading text-[1.25rem] font-bold">{copy.brutal.name}</span>
              <span className="mt-0.5 block text-body opacity-90">{copy.brutal.blurb}</span>
            </span>
            <span
              aria-hidden="true"
              className="h-6 w-11 shrink-0 rounded-full p-0.5 transition"
              style={{ background: brutal ? NAVY : 'rgb(var(--f7-ink-rgb)/0.25)' }}
            >
              <span
                className="block h-5 w-5 rounded-full transition-transform"
                style={{ background: PAGE, transform: brutal ? 'translateX(20px)' : 'none' }}
              />
            </span>
          </button>
        ) : null}
      </section>

      <section aria-labelledby="players-h">
        <h2 id="players-h" className={cn(label, 'text-inherit opacity-70')}>
          {copy.setup.players}
        </h2>
        <ul className="mt-3 flex flex-col gap-2">
          {names.map((name, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden="true" className="w-2 shrink-0 rounded-full" style={{ background: seatColor(i) }} />
              <input
                value={name}
                onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
                placeholder={copy.setup.namePlaceholder(i + 1)}
                maxLength={24}
                aria-label={copy.setup.namePlaceholder(i + 1)}
                className="min-w-0 flex-1 rounded-xl border-2 border-[rgb(var(--f7-ink-rgb)/0.30)] px-4 py-3 text-[1.0625rem] font-semibold placeholder:font-normal placeholder:text-[rgb(var(--f7-ink-rgb)/0.5)] focus:border-[color:var(--f7-ink)] focus:outline-none"
                style={{ background: PAPER, color: NAVY }}
              />
              {names.length > 2 ? (
                <button
                  type="button"
                  aria-label={copy.setup.remove}
                  onClick={() => setNames(names.filter((_, j) => j !== i))}
                  className="rounded-xl px-3 opacity-70 hover:opacity-100"
                  style={{ background: 'rgb(var(--f7-ink-rgb)/0.1)' }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </li>
          ))}
        </ul>
        {names.length < MAX_PLAYERS ? (
          <button
            type="button"
            onClick={() => setNames([...names, ''])}
            className={cn(label, 'mt-1 inline-flex min-h-[44px] items-center gap-2 opacity-70 hover:opacity-100')}
          >
            <Plus size={14} aria-hidden="true" /> {copy.setup.addPlayer}
          </button>
        ) : null}
      </section>

      <section className="flex items-center gap-4">
        <label htmlFor="target" className={cn(label, 'opacity-70')}>
          {copy.setup.target}
        </label>
        <input
          id="target"
          type="number"
          inputMode="numeric"
          min={10}
          step={10}
          value={target}
          onChange={(e) => setTarget(Math.max(10, Number(e.target.value) || DEFAULT_TARGET))}
          className="w-28 rounded-xl border-2 border-[rgb(var(--f7-ink-rgb)/0.30)] px-3 py-2 text-center font-heading text-[1.5rem] font-bold"
          style={{ background: PAPER, color: NAVY }}
        />
      </section>

      <div className="mt-auto flex flex-col gap-3">
        <button
          type="button"
          disabled={!canStart}
          onClick={() => onStart(mode, brutal, cleaned, target)}
          className="rounded-2xl py-4 font-heading text-[1.5rem] font-bold shadow-[0_4px_0_rgb(var(--f7-ink-rgb)/0.4)] transition active:translate-y-0.5 disabled:opacity-50"
          style={{ background: NAVY, color: PAGE }}
        >
          {canStart ? copy.setup.start : copy.setup.minPlayers}
        </button>
        <p className="text-center font-mono text-micro lowercase opacity-60">{copy.setup.local}</p>
      </div>

      <section aria-labelledby="about-h" className="border-t-2 pt-6" style={{ borderColor: ink(0.2) }}>
        <h2 id="about-h" className="font-heading text-[1.375rem] font-bold text-inherit">
          {copy.seo.aboutTitle}
        </h2>
        <div className="mt-2 flex flex-col gap-3 text-body opacity-80">
          {copy.seo.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ───────────────────────────── board ───────────────────────────── */

function Board({
  copy,
  game,
  onChange,
}: {
  copy: Flip7Copy
  game: Game
  onChange: (game: Game | null) => void
}) {
  const [entering, setEntering] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [confirmNew, setConfirmNew] = useState(false)

  const t = useMemo(() => totals(game), [game])
  const ranked = useMemo(
    () =>
      game.players
        .map((p, seat) => ({ p, seat }))
        .sort((a, b) => (t[b.p.id] ?? 0) - (t[a.p.id] ?? 0)),
    [game.players, t],
  )
  const won = winner(game)
  const top = t[ranked[0]?.p.id ?? ''] ?? 0
  const tied = won === null && top >= game.target

  return (
    <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 py-5">
      <div className={cn(label, 'mb-4 flex items-baseline justify-between opacity-70')}>
        <span>
          {copy.board.round} {game.rounds.length + (won === null ? 1 : 0)}
        </span>
        <span>{game.target} pts</span>
      </div>

      {won !== null ? (
        <p
          className="mb-4 rounded-2xl border-[3px] px-4 py-4 text-center font-heading text-[1.75rem] font-bold"
          style={{ background: NAVY, color: PAGE, borderColor: CORAL }}
        >
          🏆 {copy.board.won(won.name)}
        </p>
      ) : tied ? (
        <p className="mb-4 rounded-2xl bg-[rgb(var(--f7-ink-rgb)/0.1)] px-4 py-3 text-body">{copy.board.tieNote}</p>
      ) : null}

      <ol className="flex flex-col gap-2.5">
        {ranked.map(({ p, seat }, i) => {
          const total = t[p.id] ?? 0
          const pct = Math.max(0, Math.min(100, (total / game.target) * 100))
          return (
            <li key={p.id}>
              <CardFace className="relative overflow-hidden px-4 py-3 pl-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-2.5"
                  style={{ background: seatColor(seat) }}
                />
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="font-mono text-meta opacity-50">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-heading text-[1.375rem] font-bold">{p.name}</span>
                  <span className="font-heading text-[2.25rem] font-bold leading-none tabular-nums">{total}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: 'rgb(var(--f7-ink-rgb)/0.15)' }} aria-hidden="true">
                  <div
                    className="h-full rounded-full transition-[width]"
                    style={{ width: `${pct}%`, background: seatColor(seat) }}
                  />
                </div>
                {won === null ? (
                  <p className="mt-1 font-mono text-micro lowercase opacity-60">
                    {copy.board.toTarget(Math.max(0, game.target - total))}
                  </p>
                ) : null}
              </CardFace>
            </li>
          )
        })}
      </ol>

      {showHistory ? <History game={game} /> : null}

      <div
        className="sticky bottom-0 -mx-4 mt-6 flex flex-col gap-3 px-4 py-3 backdrop-blur-[6px]"
        style={{ background: page(0.94), borderTop: '2px solid rgb(var(--f7-ink-rgb)/0.2)' }}
      >
        {won !== null ? (
          <BigButton onClick={() => onChange({ ...game, rounds: [] })}>{copy.board.rematch}</BigButton>
        ) : (
          <BigButton onClick={() => setEntering(true)}>{copy.board.scoreRound}</BigButton>
        )}
        <div className={cn(label, 'flex flex-wrap items-center justify-between gap-x-4 opacity-70')}>
          <button type="button" onClick={() => setShowHistory((v) => !v)} className="inline-flex min-h-[44px] items-center hover:opacity-100">
            {showHistory ? copy.board.hideHistory : copy.board.history}
          </button>
          <button
            type="button"
            disabled={game.rounds.length === 0}
            onClick={() => onChange({ ...game, rounds: game.rounds.slice(0, -1) })}
            className="inline-flex min-h-[44px] items-center gap-1 hover:opacity-100 disabled:opacity-40"
          >
            <Undo2 size={13} aria-hidden="true" /> {copy.board.undo}
          </button>
          <button
            type="button"
            onClick={() => (confirmNew ? onChange(null) : setConfirmNew(true))}
            onBlur={() => setConfirmNew(false)}
            className={cn('inline-flex min-h-[44px] items-center gap-1 hover:opacity-100', confirmNew && 'opacity-100')}
          >
            <Trash2 size={13} aria-hidden="true" /> {confirmNew ? copy.board.confirmNew : copy.board.newGame}
          </button>
        </div>
      </div>

      {entering ? (
        <RoundEntry
          copy={copy}
          game={game}
          onCancel={() => setEntering(false)}
          onSave={(deltas) => {
            onChange({ ...game, rounds: [...game.rounds, { deltas }] })
            setEntering(false)
          }}
        />
      ) : null}
    </div>
  )
}

function BigButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-2xl py-4 font-heading text-[1.5rem] font-bold shadow-[0_4px_0_rgb(var(--f7-ink-rgb)/0.4)] transition active:translate-y-0.5"
      style={{ background: NAVY, color: PAGE }}
    >
      {children}
    </button>
  )
}

function History({ game }: { game: Game }) {
  if (game.rounds.length === 0) return null
  return (
    <CardFace className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left font-mono text-meta tabular-nums">
        <thead>
          <tr style={{ borderBottom: '1px solid rgb(var(--f7-ink-rgb)/0.2)' }}>
            <th className="px-3 py-2 font-normal opacity-60">#</th>
            {game.players.map((p, i) => (
              <th key={p.id} className="px-3 py-2 font-semibold" style={{ color: NAVY, borderBottom: `3px solid ${seatColor(i)}` }}>
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {game.rounds.map((r, i) => (
            <tr key={i} style={{ borderBottom: '1px solid rgb(var(--f7-ink-rgb)/0.1)' }}>
              <td className="px-3 py-2 opacity-50">{i + 1}</td>
              {game.players.map((p) => (
                <td key={p.id} className="px-3 py-2">
                  {r.deltas[p.id] ?? 0}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </CardFace>
  )
}

/* ───────────────────────── round entry ───────────────────────── */

function RoundEntry({
  copy,
  game,
  onCancel,
  onSave,
}: {
  copy: Flip7Copy
  game: Game
  onCancel: () => void
  onSave: (deltas: Record<string, number>) => void
}) {
  const [entries, setEntries] = useState<Record<string, Entry>>(() =>
    Object.fromEntries(game.players.map((p) => [p.id, emptyEntry()])),
  )
  const [openId, setOpenId] = useState<string | null>(game.players[0]?.id ?? null)
  const vengeance = game.mode === 'vengeance'
  const brutal = game.brutal === true
  const openIndex = game.players.findIndex((p) => p.id === openId)
  const nextPlayer = game.players[openIndex + 1]
  const deltas = roundDeltas(game.players, entries, game.mode, brutal)
  const numbers = vengeance ? VENGEANCE_NUMBERS : NORMAL_NUMBERS
  const mods = vengeance ? VENGEANCE_MODS : NORMAL_MODS

  // Bring the player you just opened to the top, so "Next" always lands on
  // their cards without hunting for them.
  useEffect(() => {
    if (openId === null) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`entry-${openId}`)?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
  }, [openId])

  const update = (id: string, fn: (e: Entry) => Entry) =>
    setEntries((prev) => ({ ...prev, [id]: fn(prev[id] ?? emptyEntry()) }))

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.entry.title}
      className="fixed inset-0 z-40 flex h-[100dvh] flex-col"
      style={TABLE}
    >
      <header className="flex shrink-0 items-center justify-between bg-[rgb(var(--f7-ink-rgb)/0.1)] px-4 py-1.5">
        <h2 className="font-heading text-[1.375rem] font-bold" style={{ color: NAVY }}>
          {copy.entry.title}
        </h2>
        <button type="button" onClick={onCancel} className={cn(label, '-mr-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 opacity-70 hover:opacity-100')}>
          {copy.entry.cancel}
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <ul className="mx-auto flex max-w-3xl flex-col gap-3">
          {game.players.map((p, seat) => {
            const e = entries[p.id] ?? emptyEntry()
            const open = openId === p.id
            const flip7 = isFlip7(e)
            const score = deltas[p.id] ?? 0
            const empty = e.numbers.length === 0 && e.mods.length === 0 && !e.double && !e.halve
            return (
              <li key={p.id} id={`entry-${p.id}`} className="scroll-mt-2">
                <CardFace className="relative overflow-hidden pl-3">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2.5" style={{ background: seatColor(seat) }} />
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : p.id)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-heading text-[1.375rem] font-bold">{p.name}</span>
                      <span className="block truncate font-mono text-micro lowercase opacity-60">
                        {e.busted ? copy.entry.busted : empty ? copy.entry.empty : summary(e, copy)}
                      </span>
                    </span>
                    {flip7 ? (
                      <span className="rounded-full px-2 py-0.5 font-mono text-micro font-bold" style={{ background: CORAL, color: PAGE }}>
                        {copy.entry.flip7}
                      </span>
                    ) : null}
                    <span className="font-heading text-[2rem] font-bold leading-none tabular-nums">{score}</span>
                  </button>

                  {open ? (
                    <div className="flex flex-col gap-4 px-4 pb-4">
                      <div>
                        <p className="mb-2 font-mono text-micro lowercase opacity-60">
                          {copy.entry.numbers} — {copy.entry.tapHint}
                        </p>
                        <div className="grid grid-cols-4 gap-2 min-[360px]:grid-cols-5 sm:grid-cols-7">
                          {numbers.map((n) => {
                            const count = e.numbers.filter((x) => x === n).length
                            const max = vengeance && n === 13 ? 2 : 1
                            const color = NUMBER_COLORS[n] ?? NAVY
                            const on = count > 0
                            return (
                              <button
                                key={n}
                                type="button"
                                disabled={e.busted}
                                aria-pressed={on}
                                aria-label={`${n}${count > 1 ? ' ×2' : ''}`}
                                onClick={() =>
                                  update(p.id, (cur) => {
                                    const rest = cur.numbers.filter((x) => x !== n)
                                    const next = (count + 1) % (max + 1)
                                    return { ...cur, numbers: [...rest, ...Array<number>(next).fill(n)] }
                                  })
                                }
                                className={cn(
                                  'relative aspect-[3/4] rounded-xl border-[3px] font-heading text-[2rem] font-bold transition duration-150 ease-out motion-reduce:transition-none disabled:opacity-30',
                                  on
                                    ? '-translate-y-1.5 border-[color:var(--f7-ink)] shadow-[0_8px_14px_-4px_rgb(var(--f7-ink-rgb)/0.55)]'
                                    : 'border-dashed border-[rgb(var(--f7-ink-rgb)/0.35)] hover:border-[rgb(var(--f7-ink-rgb)/0.60)]',
                                )}
                                style={
                                  on
                                    ? { background: color, color: onColor(color) }
                                    : { background: 'transparent', color: NAVY, opacity: 0.55 }
                                }
                              >
                                {n}
                                {on ? (
                                  <span
                                    aria-hidden="true"
                                    className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 px-1 font-mono text-micro"
                                    style={{ background: NAVY, borderColor: PAGE, color: PAGE }}
                                  >
                                    {count > 1 ? '×2' : <Check size={14} strokeWidth={3} />}
                                  </span>
                                ) : null}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="mb-2 font-mono text-micro lowercase opacity-60">{copy.entry.modifiers}</p>
                        <div className="flex flex-wrap gap-2">
                          {mods.map((m) => {
                            const count = e.mods.filter((x) => x === m).length
                            return (
                              <ModChip
                                key={m}
                                on={count > 0}
                                disabled={e.busted}
                                badge={count > 1 ? `×${count}` : undefined}
                                onClick={() =>
                                  update(p.id, (cur) => {
                                    const rest = cur.mods.filter((x) => x !== m)
                                    const next = (count + 1) % 3
                                    return { ...cur, mods: [...rest, ...Array<number>(next).fill(m)] }
                                  })
                                }
                              >
                                {m > 0 ? `+${m}` : `−${Math.abs(m)}`}
                              </ModChip>
                            )
                          })}
                          {vengeance ? (
                            <ModChip on={e.halve} disabled={e.busted} onClick={() => update(p.id, (c) => ({ ...c, halve: !c.halve }))}>
                              {copy.entry.halve}
                            </ModChip>
                          ) : (
                            <ModChip on={e.double} disabled={e.busted} onClick={() => update(p.id, (c) => ({ ...c, double: !c.double }))}>
                              {copy.entry.double}
                            </ModChip>
                          )}
                        </div>
                      </div>

                      {flip7 ? (
                        <p className="rounded-xl px-3 py-2 font-heading text-[1.125rem] font-bold" style={{ background: TEAL, color: PAGE }}>
                          {copy.entry.flip7} {copy.entry.flip7Bonus.replace('15', String(FLIP_7_BONUS))}
                        </p>
                      ) : null}

                      {brutal && flip7 ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-micro lowercase opacity-60">{copy.entry.steal}</span>
                          <ModChip on={e.stealFrom === null} onClick={() => update(p.id, (c) => ({ ...c, stealFrom: null }))}>
                            {copy.entry.takeBonus}
                          </ModChip>
                          {game.players
                            .filter((o) => o.id !== p.id)
                            .map((o) => (
                              <ModChip key={o.id} on={e.stealFrom === o.id} onClick={() => update(p.id, (c) => ({ ...c, stealFrom: o.id }))}>
                                −15 {o.name}
                              </ModChip>
                            ))}
                        </div>
                      ) : null}

                      <button
                        type="button"
                        aria-pressed={e.busted}
                        onClick={() => update(p.id, (c) => ({ ...c, busted: !c.busted }))}
                        className="min-h-[44px] rounded-xl border-2 px-4 font-heading text-[1.125rem] font-bold transition"
                        style={{
                          background: e.busted ? CORAL : 'transparent',
                          borderColor: CORAL,
                          color: e.busted ? PAGE : CORAL,
                        }}
                      >
                        {copy.entry.bust}
                      </button>
                    </div>
                  ) : null}
                </CardFace>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="shrink-0 bg-[rgb(var(--f7-ink-rgb)/0.1)] px-4 py-3">
        <div className="mx-auto flex max-w-3xl gap-3">
          {nextPlayer === undefined ? (
            <BigButton onClick={() => onSave(deltas)}>{copy.entry.save}</BigButton>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onSave(deltas)}
                className="min-h-[56px] shrink-0 rounded-2xl border-[3px] px-4 font-heading text-[1.25rem] font-bold transition active:translate-y-0.5"
                style={{ borderColor: NAVY, color: NAVY }}
              >
                {copy.entry.save}
              </button>
              <div className="min-w-0 flex-1">
                <BigButton onClick={() => setOpenId(nextPlayer.id)}>
                  <span className="block truncate px-1">{copy.entry.next(nextPlayer.name)}</span>
                </BigButton>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** "11 + 5 + 12 ×2 +4 = 60" style one-liner for a collapsed player row. */
function summary(e: Entry, copy: Flip7Copy): string {
  const parts: string[] = []
  if (e.numbers.length > 0) parts.push([...e.numbers].sort((a, b) => a - b).join(' '))
  if (e.double) parts.push(copy.entry.double)
  if (e.halve) parts.push(copy.entry.halve)
  if (e.mods.length > 0) parts.push(e.mods.map((m) => (m > 0 ? `+${m}` : `−${Math.abs(m)}`)).join(' '))
  return parts.join(' · ')
}

function ModChip({
  on,
  disabled,
  badge,
  onClick,
  children,
}: {
  on: boolean
  disabled?: boolean
  badge?: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-[44px] min-w-[56px] items-center justify-center gap-1.5 rounded-xl border-[3px] px-3 font-heading text-[1.25rem] font-bold transition duration-150 ease-out motion-reduce:transition-none disabled:opacity-30',
        on
          ? '-translate-y-0.5 border-[color:var(--f7-ink)] shadow-[0_6px_12px_-4px_rgb(var(--f7-ink-rgb)/0.55)]'
          : 'border-dashed border-[rgb(var(--f7-ink-rgb)/0.35)] hover:border-[rgb(var(--f7-ink-rgb)/0.60)]',
      )}
      style={on ? { background: MODIFIER, color: CARD_DARK } : { background: 'transparent', color: NAVY, opacity: 0.6 }}
    >
      {on ? <Check aria-hidden="true" size={16} strokeWidth={3} /> : null}
      {children}
      {badge !== undefined ? <span className="font-mono text-micro">{badge}</span> : null}
    </button>
  )
}

/** Navy or cream, whichever reads better on a filled card of this color. */
function onColor(hex: string): string {
  const lum = (h: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) =>
      v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
    ) as [number, number, number]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const ratio = (a: string, b: string) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]
    return (hi + 0.05) / (lo + 0.05)
  }
  return ratio(hex, CARD_DARK) >= ratio(hex, CARD_LIGHT) ? CARD_DARK : CARD_LIGHT
}
