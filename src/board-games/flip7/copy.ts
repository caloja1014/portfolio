import type { Locale } from '../../domain/shared/locale'

export interface Flip7Copy {
  back: string
  title: string
  tagline: string
  modes: {
    normal: { name: string; blurb: string }
    vengeance: { name: string; blurb: string }
  }
  brutal: { name: string; blurb: string }
  setup: {
    mode: string
    players: string
    addPlayer: string
    namePlaceholder: (n: number) => string
    remove: string
    target: string
    start: string
    minPlayers: string
    resume: string
    local: string
  }
  board: {
    round: string
    scoreRound: string
    history: string
    hideHistory: string
    undo: string
    newGame: string
    confirmNew: string
    toTarget: (n: number) => string
    won: (name: string) => string
    rematch: string
    tieNote: string
    lead: string
  }
  entry: {
    title: string
    cancel: string
    save: string
    bust: string
    cards: string
    bonus: string
    penalty: string
    double: string
    halve: string
    zero: string
    flip7: string
    steal: string
    takeBonus: string
    scores: string
  }
}

const en: Flip7Copy = {
  back: 'All games',
  title: 'Flip 7',
  tagline: 'Score keeper',
  modes: {
    normal: { name: 'Normal', blurb: 'Race to the target. Bust and you score zero.' },
    vengeance: {
      name: 'Vengeance',
      blurb: '÷2 and minus modifiers, plus The Zero. With a Vengeance expansion deck.',
    },
  },
  brutal: {
    name: 'Brutal',
    blurb: 'Rounds can go below zero, and a Flip 7 can take 15 from a rival instead.',
  },
  setup: {
    mode: 'Mode',
    players: 'Players',
    addPlayer: 'Add player',
    namePlaceholder: (n) => `Player ${n}`,
    remove: 'Remove',
    target: 'Target score',
    start: 'Start game',
    minPlayers: 'Add at least two players',
    resume: 'Resume game',
    local: 'Names and scores are stored only in this browser.',
  },
  board: {
    round: 'Round',
    scoreRound: 'Score round',
    history: 'History',
    hideHistory: 'Hide history',
    undo: 'Undo last round',
    newGame: 'New game',
    confirmNew: 'Tap again to discard this game',
    toTarget: (n) => `${n} to go`,
    won: (name) => `${name} wins`,
    rematch: 'Rematch',
    tieNote: 'Tied at the top — play another round.',
    lead: 'Lead',
  },
  entry: {
    title: 'Score the round',
    cancel: 'Cancel',
    save: 'Save round',
    bust: 'Bust',
    cards: 'Number cards',
    bonus: 'Modifiers',
    penalty: 'Modifiers (−)',
    double: '×2',
    halve: '÷2',
    zero: 'The Zero',
    flip7: 'Flip 7',
    steal: 'Flip 7 effect',
    takeBonus: '+15 for me',
    scores: 'Scores',
  },
}

const es: Flip7Copy = {
  back: 'Todos los juegos',
  title: 'Flip 7',
  tagline: 'Marcador',
  modes: {
    normal: { name: 'Normal', blurb: 'Carrera a la meta. Si te pasas, sumas cero.' },
    vengeance: {
      name: 'Venganza',
      blurb: '÷2 y modificadores negativos, más El Cero. Con el mazo With a Vengeance.',
    },
  },
  brutal: {
    name: 'Brutal',
    blurb: 'Las rondas pueden bajar de cero y un Flip 7 puede quitarle 15 a un rival.',
  },
  setup: {
    mode: 'Modo',
    players: 'Jugadores',
    addPlayer: 'Añadir jugador',
    namePlaceholder: (n) => `Jugador ${n}`,
    remove: 'Quitar',
    target: 'Puntos para ganar',
    start: 'Empezar partida',
    minPlayers: 'Añade al menos dos jugadores',
    resume: 'Continuar partida',
    local: 'Nombres y puntajes se guardan solo en este navegador.',
  },
  board: {
    round: 'Ronda',
    scoreRound: 'Anotar ronda',
    history: 'Historial',
    hideHistory: 'Ocultar historial',
    undo: 'Deshacer última ronda',
    newGame: 'Nueva partida',
    confirmNew: 'Toca otra vez para descartar esta partida',
    toTarget: (n) => `Faltan ${n}`,
    won: (name) => `Gana ${name}`,
    rematch: 'Revancha',
    tieNote: 'Empate arriba — jueguen otra ronda.',
    lead: 'Líder',
  },
  entry: {
    title: 'Anotar la ronda',
    cancel: 'Cancelar',
    save: 'Guardar ronda',
    bust: 'Se pasó',
    cards: 'Cartas numéricas',
    bonus: 'Modificadores',
    penalty: 'Modificadores (−)',
    double: '×2',
    halve: '÷2',
    zero: 'El Cero',
    flip7: 'Flip 7',
    steal: 'Efecto del Flip 7',
    takeBonus: '+15 para mí',
    scores: 'Puntajes',
  },
}

export const FLIP7_COPY: Readonly<Record<Locale, Flip7Copy>> = { 'en-US': en, 'es-ES': es }
