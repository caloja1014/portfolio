import type { ContactInvitation } from '../../domain/entities/contact'
import { contactChannelId } from '../../domain/shared/identifier'
import { profile } from './profile.content'

/** Shared with the links board so one address cannot drift from the other. */
export const EMAIL = 'contact@caloja.dev'

const PHONE = '+593 99 035 8359'

/** Resolved when the site is built, so the footer never goes stale. */
const currentYear = new Date().getFullYear()

export const contact: ContactInvitation = {
  headline: {
    'en-US': 'Have something heavy to move?',
    'es-ES': '¿Tienes algo pesado que mover?',
  },
  body: {
    'en-US':
      "Tell me what's breaking, or what you want to build. I'll tell you honestly whether I'm the right person for it.",
    'es-ES':
      'Cuéntame qué se está rompiendo, o qué quieres construir. Te diré con honestidad si soy la persona indicada.',
  },
  channels: [
    {
      id: contactChannelId('email'),
      kind: 'email',
      label: { 'en-US': EMAIL, 'es-ES': EMAIL },
      href: `mailto:${EMAIL}`,
      primary: true,
      published: true,
    },
    {
      // On record, off the page: email is the only channel published.
      id: contactChannelId('phone'),
      kind: 'phone',
      label: { 'en-US': PHONE, 'es-ES': PHONE },
      href: `tel:${PHONE.replace(/\s/g, '')}`,
      primary: false,
      published: false,
    },
    {
      id: contactChannelId('location'),
      kind: 'location',
      label: { 'en-US': 'ecuador · utc−5', 'es-ES': 'ecuador · utc−5' },
      href: null,
      primary: false,
      published: true,
    },
    {
      id: contactChannelId('linkedin'),
      kind: 'linkedin',
      label: { 'en-US': 'linkedin', 'es-ES': 'linkedin' },
      href: 'https://www.linkedin.com/in/carlosloja/',
      primary: false,
      published: true,
    },
    {
      id: contactChannelId('github'),
      kind: 'github',
      label: { 'en-US': 'github', 'es-ES': 'github' },
      href: 'https://github.com/caloja1014',
      primary: false,
      published: true,
    },
  ],
  copyright: {
    'en-US': `© ${currentYear} ${profile.name.toLowerCase()}`,
    'es-ES': `© ${currentYear} ${profile.name.toLowerCase()}`,
  },
}
