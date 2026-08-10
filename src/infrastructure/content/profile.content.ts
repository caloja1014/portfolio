import type { Profile } from '../../domain/entities/profile'
import { statId } from '../../domain/shared/identifier'

export const profile: Profile = {
  name: 'Carlos Loja Guevara',
  role: {
    'en-US': 'Senior software consultant',
    'es-ES': 'Consultor senior de software',
  },
  headline: {
    'en-US': 'I move heavy systems into the cloud, and I ship what runs on top.',
    'es-ES': 'Muevo sistemas pesados a la nube, y construyo lo que corre encima.',
  },
  intro: {
    'en-US': [
      "I'm Carlos — a senior software consultant, full-stack developer and computer scientist. On-premise databases into Salesforce. Progress 4GL into Spark SQL. Products from an empty repo to something a business actually depends on.",
      'The part I like best is the explaining. Three NASA Space Apps runs taught me that: we won a global Best Storytelling category, and it turns out the same skill is what makes a migration plan land with the people paying for it.',
    ],
    'es-ES': [
      'Soy Carlos: consultor senior de software, desarrollador full-stack y científico de la computación. Bases de datos on-premise hacia Salesforce. Progress 4GL hacia Spark SQL. Productos que van de un repositorio vacío a algo de lo que un negocio realmente depende.',
      'Lo que más me gusta es explicar. Tres ediciones del NASA Space Apps me lo enseñaron: ganamos la categoría global de Best Storytelling, y resulta que esa misma habilidad es la que hace que un plan de migración convenza a quienes lo pagan.',
    ],
  },
  availability: {
    status: 'open',
    label: {
      'en-US': 'open to consulting engagements',
      'es-ES': 'disponible para proyectos de consultoría',
    },
  },
  resumeUrl: {
    'en-US': '/resume.pdf',
    'es-ES': '/resume_es.pdf',
  },
  stats: [
    {
      id: statId('years'),
      value: { 'en-US': '9', 'es-ES': '9' },
      label: { 'en-US': 'years shipping', 'es-ES': 'años entregando' },
    },
    {
      id: statId('clients'),
      value: { 'en-US': '6', 'es-ES': '6' },
      label: { 'en-US': 'companies & clients', 'es-ES': 'empresas y clientes' },
    },
    {
      id: statId('space-apps'),
      value: { 'en-US': '3', 'es-ES': '3' },
      label: { 'en-US': 'Space Apps runs', 'es-ES': 'ediciones de Space Apps' },
    },
    {
      id: statId('aws'),
      value: { 'en-US': 'AWS', 'es-ES': 'AWS' },
      label: {
        'en-US': 'certified cloud practitioner',
        'es-ES': 'certified cloud practitioner',
      },
    },
  ],
}
