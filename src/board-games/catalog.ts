import type { Locale } from '../domain/shared/locale'

export interface BoardGame {
  readonly slug: string
  readonly title: string
  readonly summary: Readonly<Record<Locale, string>>
  readonly tags: Readonly<Record<Locale, readonly string[]>>
  readonly featured: boolean
}

/**
 * The board-games catalog. Each entry is a full-screen app at
 * `/board-games/<slug>`; add a game here and a page under `pages/board-games/`.
 */
export const BOARD_GAMES: readonly BoardGame[] = [
  {
    slug: 'flip7',
    title: 'Flip 7',
    summary: {
      'en-US': 'Score keeper for Flip 7 in Normal and Vengeance modes. Players and scores stay on this device.',
      'es-ES': 'Marcador de Flip 7 en modos Normal y Venganza. Jugadores y puntajes se quedan en este dispositivo.',
    },
    tags: {
      'en-US': ['Score keeper', 'Normal', 'Vengeance', 'Saved locally'],
      'es-ES': ['Marcador', 'Normal', 'Venganza', 'Guardado local'],
    },
    featured: true,
  },
]

export const BOARD_GAMES_COPY: Readonly<
  Record<Locale, { title: string; intro: string; open: string }>
> = {
  'en-US': {
    title: 'Board games',
    intro: 'Score keepers for the games on my table. Each one opens full screen and keeps everything on your device.',
    open: 'Open',
  },
  'es-ES': {
    title: 'Juegos de mesa',
    intro: 'Marcadores para los juegos de mi mesa. Cada uno abre en pantalla completa y guarda todo en tu dispositivo.',
    open: 'Abrir',
  },
}
