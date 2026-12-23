import { Minus, Plus, Trash2, Undo2, X } from 'lucide-react'
import { useRouter } from 'next/router'
import { useMemo, useState } from 'react'

import { toLocale } from '../../domain/shared/locale'
import { cn } from '../../presentation/lib/cn'
import { GameShell } from '../shared/game-shell'
import { useLocalState } from '../shared/use-local-state'
import { FLIP7_COPY, type Flip7Copy } from './copy'
import {
  DEFAULT_TARGET,
  type Entry,
  type Game,
  type Mode,
  emptyEntry,
  roundDeltas,

  totals,
  winner,
} from './model'
import { EMPTY_STORE, STORE_KEY, type Flip7Store, isStore, newGame } from './store'

const MAX_PLAYERS = 18

export function Flip7App() {
  const router = useRouter()
  const copy = FLIP7_COPY[toLocale(router.locale)]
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
    <GameShell
      backHref="/board-games"
      backLabel={copy.back}
      title={`${copy.title} · ${copy.tagline}`}
      actions={
        game === null ? null : (
          <span className="border border-frame px-2 py-0.5 text-ink">
            {copy.modes[game.mode].name}
            {game.brutal === true ? ` · ${copy.brutal.name}` : ''}
          </span>
        )
      }
    >
      {!ready ? null : game === null ? (
        <Setup copy={copy} store={store} onStart={startGame} />
      ) : (
        <Board key={game.players.map((p) => p.id).join()} copy={copy} game={game} onChange={setGame} />
      )}
    </GameShell>
  )
}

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
  const [names, setNames] = useState<string[]>(
    store.roster.length >= 2 ? [...store.roster] : ['', ''],
  )
  const [target, setTarget] = useState(DEFAULT_TARGET)

  const cleaned = names.map((n) => n.trim()).filter((n) => n !== '')
  const canStart = cleaned.length >= 2

  return (
    <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col gap-8 px-5 py-8">
      <section aria-labelledby="mode-h">
        <h2 id="mode-h" className="font-mono text-meta lowercase text-ink-muted">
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
                'border p-4 text-left transition-colors',
                mode === m ? 'border-frame-accent bg-surface' : 'border-frame hover:border-frame-strong',
              )}
            >
              <span className="block font-heading text-item text-ink">{copy.modes[m].name}</span>
              <span className="mt-1 block text-body text-ink-muted">{copy.modes[m].blurb}</span>
            </button>
          ))}
        </div>
        {mode === 'vengeance' ? (
          <button
            type="button"
            aria-pressed={brutal}
            onClick={() => setBrutal(!brutal)}
            className={cn(
              'mt-3 w-full border p-4 text-left transition-colors',
              brutal ? 'border-frame-accent bg-surface' : 'border-frame hover:border-frame-strong',
            )}
          >
            <span className="block font-heading text-item text-ink">{copy.brutal.name}</span>
            <span className="mt-1 block text-body text-ink-muted">{copy.brutal.blurb}</span>
          </button>
        ) : null}
      </section>

      <section aria-labelledby="players-h">
        <h2 id="players-h" className="font-mono text-meta lowercase text-ink-muted">
          {copy.setup.players}
        </h2>
        <ul className="mt-3 flex flex-col gap-2">
          {names.map((name, i) => (
            <li key={i} className="flex gap-2">
              <input
                value={name}
                onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
                placeholder={copy.setup.namePlaceholder(i + 1)}
                maxLength={24}
                aria-label={copy.setup.namePlaceholder(i + 1)}
                className="min-w-0 flex-1 border border-frame bg-transparent px-3 py-3 text-ink"
              />
              {names.length > 2 ? (
                <button
                  type="button"
                  aria-label={copy.setup.remove}
                  onClick={() => setNames(names.filter((_, j) => j !== i))}
                  className="border border-frame px-3 text-ink-muted hover:text-ink"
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
            className="mt-3 inline-flex items-center gap-2 font-mono text-meta lowercase text-ink-muted hover:text-ink"
          >
            <Plus size={14} aria-hidden="true" /> {copy.setup.addPlayer}
          </button>
        ) : null}
      </section>

      <section className="flex items-center gap-4">
        <label htmlFor="target" className="font-mono text-meta lowercase text-ink-muted">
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
          className="w-28 border border-frame bg-transparent px-3 py-2 text-ink"
        />
      </section>

      <div className="mt-auto flex flex-col gap-3">
        <button
          type="button"
          disabled={!canStart}
          onClick={() => onStart(mode, brutal, cleaned, target)}
          className="btn btn-primary w-full justify-center py-4"
        >
          {canStart ? copy.setup.start : copy.setup.minPlayers}
        </button>
        <p className="text-center font-mono text-micro lowercase text-ink-faint">{copy.setup.local}</p>
      </div>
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
    () => [...game.players].sort((a, b) => (t[b.id] ?? 0) - (t[a.id] ?? 0)),
    [game.players, t],
  )
  const won = winner(game)
  const top = t[ranked[0]?.id ?? ''] ?? 0
  const tied = won === null && top >= game.target

  return (
    <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 py-5">
      <div className="mb-4 flex items-baseline justify-between font-mono text-meta lowercase text-ink-muted">
        <span>
          {copy.board.round} {game.rounds.length + (won === null ? 1 : 0)}
        </span>
        <span>
          {game.target} pts
        </span>
      </div>

      {won !== null ? (
        <p className="mb-4 border border-frame-accent bg-surface px-4 py-3 font-heading text-item text-accent-300">
          {copy.board.won(won.name)}
        </p>
      ) : tied ? (
        <p className="mb-4 border border-frame px-4 py-3 text-body text-ink-muted">{copy.board.tieNote}</p>
      ) : null}

      <ol className="flex flex-col gap-2">
        {ranked.map((p, i) => {
          const total = t[p.id] ?? 0
          const pct = Math.max(0, Math.min(100, (total / game.target) * 100))
          return (
            <li key={p.id} className="blueprint relative border-frame px-4 py-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="font-mono text-meta text-ink-faint">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 truncate font-heading text-item text-ink">{p.name}</span>
                {won?.id === p.id ? (
                  <span className="font-mono text-micro lowercase text-accent-300">{copy.board.lead}</span>
                ) : null}
                <span className="font-heading text-[2rem] leading-none tabular-nums text-ink">{total}</span>
              </div>
              <div className="mt-2 h-[3px] bg-rule" aria-hidden="true">
                <div className="h-full bg-accent-500 transition-[width]" style={{ width: `${pct}%` }} />
              </div>
              {won === null ? (
                <p className="mt-1 font-mono text-micro lowercase text-ink-faint">
                  {copy.board.toTarget(Math.max(0, game.target - total))}
                </p>
              ) : null}
            </li>
          )
        })}
      </ol>

      {showHistory ? <History copy={copy} game={game} /> : null}

      <div className="sticky bottom-0 -mx-4 mt-6 flex flex-col gap-3 border-t border-divider bg-veil px-4 py-3 backdrop-blur-[6px]">
        {won !== null ? (
          <button
            type="button"
            className="btn btn-primary w-full justify-center py-4"
            onClick={() => onChange({ ...game, rounds: [] })}
          >
            {copy.board.rematch}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary w-full justify-center py-4"
            onClick={() => setEntering(true)}
          >
            {copy.board.scoreRound}
          </button>
        )}
        <div className="flex items-center justify-between font-mono text-meta lowercase text-ink-muted">
          <button type="button" onClick={() => setShowHistory((v) => !v)} className="hover:text-ink">
            {showHistory ? copy.board.hideHistory : copy.board.history}
          </button>
          <button
            type="button"
            disabled={game.rounds.length === 0}
            onClick={() => onChange({ ...game, rounds: game.rounds.slice(0, -1) })}
            className="inline-flex items-center gap-1 hover:text-ink disabled:opacity-40"
          >
            <Undo2 size={13} aria-hidden="true" /> {copy.board.undo}
          </button>
          <button
            type="button"
            onClick={() => (confirmNew ? onChange(null) : setConfirmNew(true))}
            onBlur={() => setConfirmNew(false)}
            className={cn('inline-flex items-center gap-1 hover:text-ink', confirmNew && 'text-ink')}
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

function History({ copy, game }: { copy: Flip7Copy; game: Game }) {
  if (game.rounds.length === 0) return null
  return (
    <div className="mt-6 overflow-x-auto border border-frame">
      <table className="w-full border-collapse text-left font-mono text-meta tabular-nums">
        <thead>
          <tr className="border-b border-divider text-ink-muted">
            <th className="px-3 py-2 font-normal lowercase">{copy.board.round}</th>
            {game.players.map((p) => (
              <th key={p.id} className="px-3 py-2 font-normal">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {game.rounds.map((r, i) => (
            <tr key={i} className="border-b border-rule last:border-0">
              <td className="px-3 py-2 text-ink-faint">{i + 1}</td>
              {game.players.map((p) => (
                <td key={p.id} className="px-3 py-2 text-ink">
                  {r.deltas[p.id] ?? 0}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
  const vengeance = game.mode === 'vengeance'
  const brutal = game.brutal === true
  const deltas = roundDeltas(game.players, entries, game.mode, game.brutal === true)

  const patch = (id: string, change: Partial<Entry>) =>
    setEntries((prev) => ({ ...prev, [id]: { ...(prev[id] ?? emptyEntry()), ...change } }))

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.entry.title}
      className="fixed inset-0 z-40 flex h-[100dvh] flex-col bg-bg"
    >
      <header className="flex shrink-0 items-center justify-between border-b border-divider px-4 py-3">
        <h2 className="font-heading text-item text-ink">{copy.entry.title}</h2>
        <button type="button" onClick={onCancel} className="font-mono text-meta lowercase text-ink-muted hover:text-ink">
          {copy.entry.cancel}
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <ul className="mx-auto flex max-w-3xl flex-col gap-3">
          {game.players.map((p) => {
            const e = entries[p.id] ?? emptyEntry()
            return (
              <li key={p.id} className={cn('border border-frame p-4', e.busted && 'opacity-60')}>
                <div className="flex items-center gap-3">
                  <span className="min-w-0 flex-1 truncate font-heading text-item text-ink">{p.name}</span>
                  <span className="font-heading text-[1.75rem] leading-none tabular-nums text-accent-300">
                    {deltas[p.id] ?? 0}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-end gap-3">
                  <Chip on={e.busted} onClick={() => patch(p.id, { busted: !e.busted })}>
                    {copy.entry.bust}
                  </Chip>
                  <Num label={copy.entry.cards} value={e.cards} min={0} disabled={e.busted} onChange={(v) => patch(p.id, { cards: v })} />
                  {vengeance ? (
                    <Num label={copy.entry.penalty} value={-e.bonus} min={0} disabled={e.busted} onChange={(v) => patch(p.id, { bonus: -v })} />
                  ) : (
                    <Num label={copy.entry.bonus} value={e.bonus} min={0} disabled={e.busted} onChange={(v) => patch(p.id, { bonus: v })} />
                  )}
                  {vengeance ? null : (
                    <Chip on={e.double} disabled={e.busted} onClick={() => patch(p.id, { double: !e.double })}>
                      {copy.entry.double}
                    </Chip>
                  )}
                  <Chip on={e.flip7} disabled={e.busted} onClick={() => patch(p.id, { flip7: !e.flip7, stealFrom: null })}>
                    {copy.entry.flip7}
                  </Chip>
                  {vengeance ? (
                    <>
                      <Chip on={e.halve} disabled={e.busted} onClick={() => patch(p.id, { halve: !e.halve })}>
                        {copy.entry.halve}
                      </Chip>
                      <Chip on={e.zero} disabled={e.busted} onClick={() => patch(p.id, { zero: !e.zero })}>
                        {copy.entry.zero}
                      </Chip>
                    </>
                  ) : null}
                </div>

                {vengeance && brutal && e.flip7 && !e.busted ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-micro lowercase text-ink-faint">{copy.entry.steal}</span>
                    <Chip on={e.stealFrom === null} onClick={() => patch(p.id, { stealFrom: null })}>
                      {copy.entry.takeBonus}
                    </Chip>
                    {game.players
                      .filter((o) => o.id !== p.id)
                      .map((o) => (
                        <Chip key={o.id} on={e.stealFrom === o.id} onClick={() => patch(p.id, { stealFrom: o.id })}>
                          −15 {o.name}
                        </Chip>
                      ))}
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="shrink-0 border-t border-divider bg-veil px-4 py-3">
        <button
          type="button"
          className="btn btn-primary mx-auto flex w-full max-w-3xl justify-center py-4"
          onClick={() => onSave(deltas)}
        >
          {copy.entry.save}
        </button>
      </div>
    </div>
  )
}

function Chip({
  on,
  disabled,
  onClick,
  children,
}: {
  on: boolean
  disabled?: boolean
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
        'min-h-[44px] border px-3 font-mono text-meta lowercase transition-colors disabled:opacity-40',
        on ? 'border-frame-accent bg-surface text-ink' : 'border-frame text-ink-muted hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

function Num({
  label,
  value,
  min,
  disabled,
  onChange,
}: {
  label: string
  value: number
  min?: number
  disabled?: boolean
  onChange: (v: number) => void
}) {
  const clamp = (v: number) => (min === undefined ? v : Math.max(min, v))
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-micro lowercase text-ink-faint">{label}</span>
      <div className="flex">
        <button type="button" disabled={disabled} aria-label={`${label} −`} onClick={() => onChange(clamp(value - 1))} className="min-h-[44px] border border-frame px-3 text-ink-muted disabled:opacity-40">
          <Minus size={14} aria-hidden="true" />
        </button>
        <input
          type="number"
          inputMode="numeric"
          aria-label={label}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(clamp(Math.trunc(Number(e.target.value)) || 0))}
          className="w-16 border-y border-frame bg-transparent text-center tabular-nums text-ink disabled:opacity-40"
        />
        <button type="button" disabled={disabled} aria-label={`${label} +`} onClick={() => onChange(value + 1)} className="min-h-[44px] border border-frame px-3 text-ink-muted disabled:opacity-40">
          <Plus size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

