import type { CommunityInvolvement } from '../../domain/entities/community'
import { factId, figureId } from '../../domain/shared/identifier'
import { buildWithAiCuenca, devfestOrganizers, gdgAuditorium } from './images.content'

export const community: CommunityInvolvement = {
  organization: {
    'en-US': 'Google Developer Groups Guayaquil',
    'es-ES': 'Google Developer Groups Guayaquil',
  },
  narrative: {
    'en-US': [
      "I've organized GDG Guayaquil since 2020. DevFest, Google I/O Extended, meetups across several Ecuadorian cities — I curate the content, pick the speakers, and direct the volunteer teams who make the day actually work.",
      "It's the loudest part of what I do, and the part that taught me the most about explaining hard things to rooms full of people who didn't come for the details.",
    ],
    'es-ES': [
      'Organizo GDG Guayaquil desde 2020. DevFest, Google I/O Extended, meetups en varias ciudades del Ecuador: curo el contenido, elijo a los speakers y dirijo a los equipos de voluntarios que hacen que el día funcione de verdad.',
      'Es la parte más ruidosa de lo que hago, y la que más me enseñó sobre explicar cosas difíciles a salas llenas de gente que no vino por los detalles.',
    ],
  },
  facts: [
    {
      id: factId('events'),
      label: { 'en-US': 'events', 'es-ES': 'eventos' },
      value: {
        'en-US': 'DevFest · I/O Extended · meetups',
        'es-ES': 'DevFest · I/O Extended · meetups',
      },
    },
    {
      id: factId('role'),
      label: { 'en-US': 'role', 'es-ES': 'rol' },
      value: {
        'en-US': 'organizer, since nov 2020',
        'es-ES': 'organizador, desde nov 2020',
      },
    },
    {
      id: factId('content'),
      label: { 'en-US': 'content', 'es-ES': 'contenido' },
      value: {
        'en-US': 'speaker curation, agenda design',
        'es-ES': 'curaduría de speakers, diseño de agenda',
      },
    },
    {
      id: factId('partners'),
      label: { 'en-US': 'partners', 'es-ES': 'aliados' },
      value: {
        'en-US': 'universities, sponsors, companies',
        'es-ES': 'universidades, sponsors, empresas',
      },
    },
    {
      id: factId('speaking'),
      label: { 'en-US': 'speaking', 'es-ES': 'oratoria' },
      value: {
        'en-US': 'toastmasters certified',
        'es-ES': 'certificado por toastmasters',
      },
    },
  ],
  hero: {
    id: figureId('build-with-ai-cuenca'),
    image: buildWithAiCuenca,
    caption: {
      'en-US': 'build with ai · cuenca 2026',
      'es-ES': 'build with ai · cuenca 2026',
    },
  },
  gallery: [
    {
      id: figureId('gdg-auditorium'),
      image: gdgAuditorium,
      caption: {
        'en-US': 'a full house at the university',
        'es-ES': 'sala llena en la universidad',
      },
    },
    {
      id: figureId('devfest-organizers'),
      image: devfestOrganizers,
      caption: {
        'en-US': 'devfest, organizing team',
        'es-ES': 'devfest, equipo organizador',
      },
    },
  ],
}
