import { technologies, type StackGroup } from '../../domain/entities/stack'
import { stackGroupId } from '../../domain/shared/identifier'

export const stack: readonly StackGroup[] = [
  {
    id: stackGroupId('cloud'),
    label: { 'en-US': 'cloud', 'es-ES': 'nube' },
    entries: technologies('aws', 'gcp', 'microsoft fabric', 'devops / iac'),
  },
  {
    id: stackGroupId('data'),
    label: { 'en-US': 'data', 'es-ES': 'datos' },
    entries: technologies('spark sql', 'etl architecture', 'progress 4gl', 'python'),
  },
  {
    id: stackGroupId('web'),
    label: { 'en-US': 'web', 'es-ES': 'web' },
    entries: technologies('react', 'next.js', 'typescript', 'go', '.net core', 'angular'),
  },
  {
    id: stackGroupId('mobile'),
    label: { 'en-US': 'mobile', 'es-ES': 'móvil' },
    entries: technologies('flutter', 'dart', 'ionic'),
  },
  {
    id: stackGroupId('practice'),
    label: { 'en-US': 'practice', 'es-ES': 'práctica' },
    entries: [
      { 'en-US': 'microfrontends', 'es-ES': 'microfrontends' },
      { 'en-US': 'frontend architecture', 'es-ES': 'arquitectura frontend' },
      { 'en-US': 'team leadership', 'es-ES': 'liderazgo de equipos' },
    ],
  },
  {
    id: stackGroupId('certs'),
    label: { 'en-US': 'certs', 'es-ES': 'certificaciones' },
    entries: technologies('aws cloud practitioner', 'devops foundations', 'toastmasters'),
  },
]
