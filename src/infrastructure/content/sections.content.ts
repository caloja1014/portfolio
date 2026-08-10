import type { Section } from '../../domain/entities/section'
import { sectionId } from '../../domain/shared/identifier'

/*
 * The page as a numbered sequence of phases. `phase` drives both the kicker
 * over a section and its number in the header nav, so the two can never
 * disagree. Kickers are written in sentence case and uppercased in CSS.
 */
export const sections: readonly Section[] = [
  {
    id: sectionId('intro'),
    kind: 'intro',
    phase: 0,
    kicker: { 'en-US': 'who', 'es-ES': 'quién' },
    navLabel: null,
  },
  {
    id: sectionId('capabilities'),
    kind: 'capabilities',
    phase: 1,
    kicker: { 'en-US': 'what I do', 'es-ES': 'qué hago' },
    navLabel: null,
  },
  {
    id: sectionId('work'),
    kind: 'work',
    phase: 2,
    kicker: { 'en-US': 'selected work', 'es-ES': 'trabajo seleccionado' },
    navLabel: { 'en-US': 'work', 'es-ES': 'trabajo' },
  },
  {
    id: sectionId('community'),
    kind: 'community',
    phase: 3,
    kicker: { 'en-US': 'community', 'es-ES': 'comunidad' },
    navLabel: { 'en-US': 'community', 'es-ES': 'comunidad' },
  },
  {
    id: sectionId('trajectory'),
    kind: 'trajectory',
    phase: 4,
    kicker: { 'en-US': 'trajectory', 'es-ES': 'trayectoria' },
    navLabel: { 'en-US': 'track', 'es-ES': 'trayecto' },
  },
  {
    id: sectionId('stack'),
    kind: 'stack',
    phase: 5,
    kicker: { 'en-US': 'stack', 'es-ES': 'stack' },
    navLabel: { 'en-US': 'stack', 'es-ES': 'stack' },
  },
  {
    id: sectionId('contact'),
    kind: 'contact',
    phase: 6,
    kicker: { 'en-US': 'contact', 'es-ES': 'contacto' },
    navLabel: { 'en-US': 'contact', 'es-ES': 'contacto' },
  },
]
