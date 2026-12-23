import type { Locale } from '../../domain/shared/locale'

export interface Flip7Copy {
  seo: { title: string; description: string; aboutTitle: string; about: readonly string[] }
  back: string
  theme: { toDark: string; toLight: string }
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
    next: (name: string) => string
    bust: string
    numbers: string
    modifiers: string
    tapHint: string
    flip7: string
    flip7Bonus: string
    steal: string
    takeBonus: string
    double: string
    halve: string
    busted: string
    empty: string
  }
}

const en: Flip7Copy = {
  seo: {
    title: 'Flip 7 score keeper — Normal, Vengeance & Brutal',
    description:
      'A free, full-screen Flip 7 score keeper for 2–18 players. Pick the actual cards each round; Normal, Vengeance and Brutal modes follow the official rulebooks. Scores stay in your browser.',
    aboutTitle: 'About this score keeper',
    about: [
      'Keep score for Flip 7, the press-your-luck card game, without pen and paper. Each round you tap the number and modifier cards in each player’s line and the score is worked out for you, including the ×2, ÷2 and minus modifiers and the 15-point Flip 7 bonus.',
      'Play Normal (the original rules), Vengeance (the With a Vengeance deck, with ÷2, minus modifiers and The Zero) or add Brutal for negative rounds and the Flip 7 steal. First to the target score wins.',
      'Players, names and scores are saved only in this browser. Nothing is sent to a server.',
    ],
  },
  back: 'All games',
  theme: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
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
    next: (name) => `Next: ${name}`,
    bust: 'Bust',
    numbers: 'Number cards',
    modifiers: 'Modifier cards',
    tapHint: 'Tap the cards in their line. Tap again to remove.',
    flip7: 'Flip 7!',
    flip7Bonus: '+15 bonus',
    steal: 'Flip 7 effect',
    takeBonus: '+15 for me',
    double: '×2',
    halve: '÷2',
    busted: 'Busted — 0 points',
    empty: 'No cards yet',
  },
}

const es: Flip7Copy = {
  seo: {
    title: 'Marcador de Flip 7 — Normal, Venganza y Brutal',
    description:
      'Un marcador gratuito de Flip 7 en pantalla completa para 2–18 jugadores. Elige las cartas de cada ronda; los modos Normal, Venganza y Brutal siguen los reglamentos oficiales. Los puntajes se quedan en tu navegador.',
    aboutTitle: 'Sobre este marcador',
    about: [
      'Lleva el puntaje de Flip 7, el juego de cartas de arriesgar la suerte, sin papel ni lápiz. En cada ronda tocas las cartas numéricas y modificadoras de la fila de cada jugador y el puntaje se calcula solo, con los modificadores ×2, ÷2 y negativos y el bono de 15 puntos por Flip 7.',
      'Juega Normal (las reglas originales), Venganza (el mazo With a Vengeance, con ÷2, modificadores negativos y El Cero) o activa Brutal para rondas negativas y el robo del Flip 7. Gana quien llegue primero a la meta.',
      'Jugadores, nombres y puntajes se guardan solo en este navegador. No se envía nada a ningún servidor.',
    ],
  },
  back: 'Todos los juegos',
  theme: { toDark: 'Cambiar a modo oscuro', toLight: 'Cambiar a modo claro' },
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
    next: (name) => `Sigue: ${name}`,
    bust: 'Se pasó',
    numbers: 'Cartas numéricas',
    modifiers: 'Cartas modificadoras',
    tapHint: 'Toca las cartas de su fila. Toca otra vez para quitar.',
    flip7: '¡Flip 7!',
    flip7Bonus: '+15 de bono',
    steal: 'Efecto del Flip 7',
    takeBonus: '+15 para mí',
    double: '×2',
    halve: '÷2',
    busted: 'Se pasó — 0 puntos',
    empty: 'Sin cartas',
  },
}

export const FLIP7_COPY: Readonly<Record<Locale, Flip7Copy>> = { 'en-US': en, 'es-ES': es }
