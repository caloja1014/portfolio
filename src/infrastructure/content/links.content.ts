import type { LinksBoard } from '../../domain/entities/links'
import { profileLinkId } from '../../domain/shared/identifier'
import { sameUrlInEveryLocale } from '../../domain/shared/localized'
import { EMAIL } from './contact.content'
import { profile } from './profile.content'

/*
 * The links board, mirroring linktr.ee/caloja.dev. Rendered at `/links`, not
 * on the home page.
 *
 * The Linktree's own "Portfolio → caloja.dev" entry is deliberately absent:
 * the home page is that destination. Instagram is on the Linktree but its URL
 * was not recoverable from the page — add it here as one more entry when you
 * have the handle.
 *
 * Curated order, preserved by the mapper.
 */
export const linksBoard: LinksBoard = {
  title: { 'en-US': 'Links', 'es-ES': 'Enlaces' },
  intro: {
    'en-US':
      'Everywhere else I am — profiles, the resume, and the fastest way to reach me.',
    'es-ES':
      'Todos los demás lugares donde estoy: perfiles, el CV y la forma más rápida de contactarme.',
  },
  items: [
    {
      id: profileLinkId('artifacts'),
      kind: 'website',
      label: { 'en-US': 'Artifacts', 'es-ES': 'Artefactos' },
      description: {
        'en-US': 'Interactive tools, built with Claude.',
        'es-ES': 'Herramientas interactivas, construidas con Claude.',
      },
      handle: null,
      href: sameUrlInEveryLocale('/artifacts'),
      published: true,
    },
    {
      id: profileLinkId('board-games'),
      kind: 'website',
      label: { 'en-US': 'Board games', 'es-ES': 'Juegos de mesa' },
      description: {
        'en-US': 'Score keepers for the games on my table.',
        'es-ES': 'Marcadores para los juegos de mi mesa.',
      },
      handle: null,
      href: sameUrlInEveryLocale('/board-games'),
      published: true,
    },
    {
      id: profileLinkId('linkedin'),
      kind: 'linkedin',
      label: { 'en-US': 'LinkedIn', 'es-ES': 'LinkedIn' },
      description: {
        'en-US': 'Work history, and where I write about migrations.',
        'es-ES': 'Trayectoria laboral, y donde escribo sobre migraciones.',
      },
      handle: '@carlosloja',
      href: sameUrlInEveryLocale('https://www.linkedin.com/in/carlosloja/'),
      published: true,
    },
    {
      id: profileLinkId('github'),
      kind: 'github',
      label: { 'en-US': 'GitHub', 'es-ES': 'GitHub' },
      description: {
        'en-US': 'Code, experiments, and the occasional weekend build.',
        'es-ES': 'Código, experimentos y alguna construcción de fin de semana.',
      },
      handle: '@caloja1014',
      href: sameUrlInEveryLocale('https://github.com/caloja1014'),
      published: true,
    },
    // {
    //   id: profileLinkId('strava'),
    //   kind: 'strava',
    //   label: { 'en-US': 'Strava', 'es-ES': 'Strava' },
    //   description: {
    //     'en-US': 'The running. It accounts for most of the hours outside work.',
    //     'es-ES': 'Las carreras. Ocupan casi todas las horas fuera del trabajo.',
    //   },
    //   handle: null,
    //   href: sameUrlInEveryLocale('https://strava.app.link/KEHZUCww2Ub'),
    //   published: true,
    // },
    {
      id: profileLinkId('email'),
      kind: 'email',
      label: { 'en-US': 'Email', 'es-ES': 'Correo' },
      description: {
        'en-US': 'The fastest way to reach me.',
        'es-ES': 'La forma más rápida de contactarme.',
      },
      handle: EMAIL,
      href: sameUrlInEveryLocale(`mailto:${EMAIL}`),
      published: true,
    },
    {
      id: profileLinkId('resume'),
      kind: 'resume',
      label: { 'en-US': 'Resume', 'es-ES': 'CV' },
      description: {
        'en-US': 'PDF, kept current.',
        'es-ES': 'PDF, siempre actualizado.',
      },
      handle: null,
      // The one destination that differs per locale.
      href: profile.resumeUrl,
      published: true,
    },
  ],
}
