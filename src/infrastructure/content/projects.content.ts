import type { Figure } from '../../domain/entities/media'
import type { Project, Tag } from '../../domain/entities/work'
import { figureId, projectId, tagId } from '../../domain/shared/identifier'
import {
  spaceAppsCertificates,
  spaceAppsInsignia,
  spaceAppsStageFlag,
} from './images.content'

/** Most tags are tool names; the second string is only needed when one translates. */
function tag(id: string, en: string, es: string = en): Tag {
  return { id: tagId(id), label: { 'en-US': en, 'es-ES': es }, emphasis: 'default' }
}

function highlightTag(id: string, en: string, es: string): Tag {
  return { id: tagId(id), label: { 'en-US': en, 'es-ES': es }, emphasis: 'highlight' }
}

const spaceAppsGallery: readonly Figure[] = [
  {
    id: figureId('space-apps-stage'),
    image: spaceAppsStageFlag,
    caption: { 'en-US': 'on stage, global finals', 'es-ES': 'en el escenario, final global' },
  },
  {
    id: figureId('space-apps-award'),
    image: spaceAppsCertificates,
    caption: {
      'en-US': 'best storytelling award',
      'es-ES': 'premio best storytelling',
    },
  },
  {
    id: figureId('space-apps-insignia'),
    image: spaceAppsInsignia,
    caption: { 'en-US': 'nasa, with the team', 'es-ES': 'la nasa, con el equipo' },
  },
]

/*
 * Curated order — this is an edit, not a feed. The mapper preserves it.
 */
export const projects: readonly Project[] = [
  {
    id: projectId('salesforce-migration'),
    title: {
      'en-US': 'On-premise to Salesforce',
      'es-ES': 'De on-premise a Salesforce',
    },
    client: { 'en-US': 'North Highland', 'es-ES': 'North Highland' },
    period: { start: '2025-01', end: '2025-12', precision: 'year' },
    status: 'live',
    statusNote: null,
    summary: {
      'en-US': [
        "I led key components of the migration off an on-premise database, designing and building the Microsoft Fabric pipelines that extract, transform, validate and load large-scale datasets. The hard part wasn't the volume — it was proving, field by field, that what came out the other side still meant the same thing.",
      ],
      'es-ES': [
        'Lideré componentes clave de la migración desde una base de datos on-premise, diseñando y construyendo los pipelines de Microsoft Fabric que extraen, transforman, validan y cargan conjuntos de datos a gran escala. Lo difícil no fue el volumen: fue demostrar, campo por campo, que lo que salía del otro lado seguía significando lo mismo.',
      ],
    },
    tags: [
      tag('microsoft-fabric', 'microsoft fabric'),
      tag('salesforce', 'salesforce'),
      tag('spark-sql', 'spark sql'),
    ],
    gallery: [],
    link: null,
    featured: false,
  },
  {
    id: projectId('offline-order-management'),
    title: {
      'en-US': 'Offline order management',
      'es-ES': 'Gestión de pedidos sin conexión',
    },
    client: { 'en-US': 'North Highland', 'es-ES': 'North Highland' },
    period: { start: '2025-01', end: '2025-12', precision: 'year' },
    status: 'live',
    statusNote: null,
    summary: {
      'en-US': [
        'A platform for a major retailer that lets store operations continue when the internal systems fail. Outages stop being a revenue event: the stores keep selling, and everything reconciles when the network comes back.',
      ],
      'es-ES': [
        'Una plataforma para un gran retailer que permite que la operación de tienda continúe cuando los sistemas internos fallan. Las caídas dejan de costar ventas: las tiendas siguen vendiendo y todo se concilia cuando vuelve la red.',
      ],
    },
    tags: [
      tag('offline-first', 'offline-first'),
      tag('retail-ops', 'retail ops', 'operación retail'),
      tag('business-continuity', 'business continuity', 'continuidad del negocio'),
    ],
    gallery: [],
    link: null,
    featured: false,
  },
  {
    id: projectId('progress-to-spark'),
    title: {
      'en-US': 'Progress 4GL into cloud Spark SQL',
      'es-ES': 'De Progress 4GL a Spark SQL en la nube',
    },
    client: { 'en-US': 'The Bridge', 'es-ES': 'The Bridge' },
    period: { start: '2024-01', end: '2025-03', precision: 'year' },
    status: 'delivered',
    statusNote: null,
    summary: {
      'en-US': [
        'A legacy data platform in the educational travel industry, transformed into cloud-optimized pipelines on Microsoft Fabric. I refactored the complex logic for semantic accuracy and introduced reusable transformation templates, so the migration reduced technical debt instead of moving it.',
      ],
      'es-ES': [
        'Una plataforma de datos heredada en la industria de viajes educativos, convertida en pipelines optimizados para la nube sobre Microsoft Fabric. Refactoricé la lógica compleja para conservar su exactitud semántica e introduje plantillas de transformación reutilizables, para que la migración redujera la deuda técnica en lugar de mudarla.',
      ],
    },
    tags: [
      tag('progress-4gl', 'progress 4gl'),
      tag('spark-sql-bridge', 'spark sql'),
      tag('etl-architecture', 'etl architecture', 'arquitectura etl'),
    ],
    gallery: [],
    link: null,
    featured: false,
  },
  {
    id: projectId('web3-validator'),
    title: {
      'en-US': 'Web3 validator platform',
      'es-ES': 'Plataforma de validadores Web3',
    },
    client: { 'en-US': 'The Bridge', 'es-ES': 'The Bridge' },
    period: { start: '2023-01', end: '2024-12', precision: 'year' },
    status: 'shipped',
    statusNote: null,
    summary: {
      'en-US': [
        'Designed and built from scratch: validators join a blockchain network and earn rewards per lunar cycle. I led the architecture end to end — frontend, backend, infrastructure and deployment.',
      ],
      'es-ES': [
        'Diseñada y construida desde cero: los validadores se unen a una red blockchain y ganan recompensas por ciclo lunar. Lideré la arquitectura de punta a punta —frontend, backend, infraestructura y despliegue.',
      ],
    },
    tags: [
      tag('nextjs', 'next.js'),
      tag('golang', 'golang'),
      tag('gcp', 'gcp'),
      tag('tailwind', 'tailwind'),
    ],
    gallery: [],
    link: null,
    featured: false,
  },
  {
    id: projectId('campus-security'),
    title: {
      'en-US': 'Campus security app',
      'es-ES': 'App de seguridad del campus',
    },
    client: { 'en-US': 'ESPOL', 'es-ES': 'ESPOL' },
    period: { start: '2023-01', end: '2024-12', precision: 'year' },
    status: 'shipped',
    statusNote: null,
    summary: {
      'en-US': [
        'A Flutter app for real-time monitoring and emergency alerting across a university campus: incident reporting, location tracking and rapid response coordination, with flows designed in Figma so students and staff could use it under stress.',
      ],
      'es-ES': [
        'Una app en Flutter para monitoreo en tiempo real y alertas de emergencia en un campus universitario: reporte de incidentes, seguimiento de ubicación y coordinación de respuesta rápida, con flujos diseñados en Figma para que estudiantes y personal pudieran usarla bajo presión.',
      ],
    },
    tags: [tag('flutter', 'flutter'), tag('dart', 'dart'), tag('figma', 'figma')],
    gallery: [],
    link: null,
    featured: false,
  },
  {
    id: projectId('space-apps'),
    title: {
      'en-US': 'Best Storytelling, global',
      'es-ES': 'Best Storytelling, global',
    },
    client: {
      'en-US': 'NASA Space Apps · Galactic Turtles',
      'es-ES': 'NASA Space Apps · Galactic Turtles',
    },
    period: null,
    status: 'shipped',
    statusNote: { 'en-US': 'three runs', 'es-ES': 'tres ediciones' },
    summary: {
      'en-US': [
        "Three attempts at the NASA Space Apps Challenge. The first didn't make it past the local finals. The second won locally and reached the global round, where we landed in the top 40. The third took third place locally, qualified again, and won the global Best Storytelling category — which is, honestly, the prize I wanted most.",
      ],
      'es-ES': [
        'Tres intentos en el NASA Space Apps Challenge. El primero no pasó de la final local. El segundo ganó a nivel local y llegó a la ronda global, donde quedamos en el top 40. El tercero quedó tercero localmente, clasificó de nuevo y ganó la categoría global de Best Storytelling —que es, honestamente, el premio que más quería.',
      ],
    },
    tags: [
      tag('attempt-01', 'attempt 01 — local finals', 'intento 01 — final local'),
      tag(
        'attempt-02',
        'attempt 02 — local win, global top 40',
        'intento 02 — victoria local, top 40 global',
      ),
      highlightTag(
        'attempt-03',
        'attempt 03 — global best storytelling',
        'intento 03 — best storytelling global',
      ),
    ],
    gallery: spaceAppsGallery,
    link: null,
    featured: true,
  },
]
