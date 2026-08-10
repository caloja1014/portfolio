import type { Capability } from '../../domain/entities/work'
import { capabilityId } from '../../domain/shared/identifier'

export const capabilities: readonly Capability[] = [
  {
    id: capabilityId('legacy-modernization'),
    title: {
      'en-US': 'Legacy modernization',
      'es-ES': 'Modernización de sistemas heredados',
    },
    description: {
      'en-US':
        'On-premise to cloud, Progress 4GL to Spark SQL. I keep the business logic that made the old system valuable and leave the rest behind.',
      'es-ES':
        'De on-premise a la nube, de Progress 4GL a Spark SQL. Conservo la lógica de negocio que hacía valioso al sistema viejo y dejo atrás el resto.',
    },
  },
  {
    id: capabilityId('data-pipelines'),
    title: {
      'en-US': 'Data pipelines',
      'es-ES': 'Pipelines de datos',
    },
    description: {
      'en-US':
        'Extract, transform, validate, load — on Microsoft Fabric, with modular templates so the next person can read them.',
      'es-ES':
        'Extraer, transformar, validar, cargar —sobre Microsoft Fabric, con plantillas modulares para que la siguiente persona pueda leerlas.',
    },
  },
  {
    id: capabilityId('product-build'),
    title: {
      'en-US': 'Product build, end to end',
      'es-ES': 'Producto de punta a punta',
    },
    description: {
      'en-US':
        'Web and mobile from zero: Next.js, React, Go, Flutter, on AWS or GCP. Frontend, backend, infrastructure, deploy.',
      'es-ES':
        'Web y móvil desde cero: Next.js, React, Go, Flutter, sobre AWS o GCP. Frontend, backend, infraestructura, despliegue.',
    },
  },
  {
    id: capabilityId('technical-leadership'),
    title: {
      'en-US': 'Technical leadership',
      'es-ES': 'Liderazgo técnico',
    },
    description: {
      'en-US':
        'Architecture across engineering, data and product teams — and the storytelling that gets everyone to agree on one plan.',
      'es-ES':
        'Arquitectura entre los equipos de ingeniería, datos y producto —y la narrativa que logra que todos acuerden un solo plan.',
    },
  },
]
