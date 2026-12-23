import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

/** `useLayoutEffect` warns during server rendering; there it is a no-op anyway. */
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * State that lives in `localStorage` and nowhere else — nothing here ever
 * leaves the browser. Starts as `initial` on the server and first client
 * render (so hydration matches), then loads the saved value; `ready` says
 * when that has happened so the UI doesn't flash an empty game.
 */
export function useLocalState<T>(key: string, initial: T, isValid: (v: unknown) => v is T) {
  const [value, setValue] = useState<T>(initial)
  const [ready, setReady] = useState(false)

  // Layout effect: the saved value is applied before the first paint, so a
  // returning player never sees the empty setup flash before their game.
  useIsomorphicLayoutEffect(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw)
        if (isValid(parsed)) setValue(parsed)
      }
    } catch {
      // Corrupt or blocked storage: start fresh rather than crash.
    }
    setReady(true)
  }, [key])

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          // Storage full or unavailable: keep playing in memory.
        }
        return resolved
      })
    },
    [key],
  )

  return [value, update, ready] as const
}
