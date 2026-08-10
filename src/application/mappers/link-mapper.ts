import type { ProfileLink } from '../../domain/entities/links'
import type { Locale } from '../../domain/shared/locale'
import { resolveText, resolveUrl } from '../../domain/shared/localized'
import type { ProfileLinkView } from '../dto/portfolio-view'

export function mapProfileLink(link: ProfileLink, locale: Locale): ProfileLinkView {
  const href = resolveUrl(link.href, locale)

  return {
    id: link.id,
    kind: link.kind,
    label: resolveText(link.label, locale),
    description: link.description === null ? null : resolveText(link.description, locale),
    handle: link.handle,
    href,
    // A resume PDF is served from `public/`; everything else leaves the site.
    external: /^https?:/i.test(href),
  }
}
