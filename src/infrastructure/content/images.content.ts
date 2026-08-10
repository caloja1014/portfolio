import type { ImageAsset } from '../../domain/entities/media'

/*
 * The photograph registry.
 *
 * Each entry names a file under `public/`, its intrinsic size, and the focal
 * point the crop must protect. Sources live in the Claude Design project
 * ("Carlos Loja - Portfolio", uploads/) — see `docs/design-import.md` for the
 * filename mapping and how to swap the generated placeholders for the real
 * photographs.
 */

export const spaceAppsStageFlag: ImageAsset = {
  src: '/images/space-apps/stage-flag.jpg',
  alt: {
    'en-US': 'The team on stage with the Ecuadorian flag',
    'es-ES': 'El equipo en el escenario con la bandera del Ecuador',
  },
  width: 1600,
  height: 1200,
  focalPoint: { x: 50, y: 30 },
}

export const spaceAppsCertificates: ImageAsset = {
  src: '/images/space-apps/best-storytelling.jpg',
  alt: {
    'en-US':
      'Joangie Márquez, Carlos Loja and Alex Vélez holding the Best Storytelling certificates',
    'es-ES':
      'Joangie Márquez, Carlos Loja y Alex Vélez con los certificados de Best Storytelling',
  },
  width: 1600,
  height: 1200,
  focalPoint: { x: 50, y: 35 },
}

export const spaceAppsInsignia: ImageAsset = {
  src: '/images/space-apps/nasa-insignia.jpg',
  alt: {
    'en-US': 'The team under the NASA insignia',
    'es-ES': 'El equipo bajo la insignia de la NASA',
  },
  width: 1600,
  height: 1200,
  focalPoint: { x: 50, y: 40 },
}

export const buildWithAiCuenca: ImageAsset = {
  src: '/images/community/build-with-ai-cuenca-2026.jpg',
  alt: {
    'en-US': 'Build with AI Cuenca 2026 — the full room on stage',
    'es-ES': 'Build with AI Cuenca 2026 — la sala completa en el escenario',
  },
  width: 2400,
  height: 900,
  focalPoint: { x: 50, y: 55 },
}

export const gdgAuditorium: ImageAsset = {
  src: '/images/community/gdg-auditorium.jpg',
  alt: {
    'en-US': 'A packed auditorium at a GDG meetup',
    'es-ES': 'Un auditorio lleno en un meetup de GDG',
  },
  width: 1600,
  height: 1067,
  focalPoint: { x: 50, y: 60 },
}

export const devfestOrganizers: ImageAsset = {
  src: '/images/community/devfest-organizers.jpg',
  alt: {
    'en-US': 'Organizers in DevFest shirts',
    'es-ES': 'Organizadores con camisetas del DevFest',
  },
  width: 1600,
  height: 1067,
  focalPoint: { x: 50, y: 30 },
}
