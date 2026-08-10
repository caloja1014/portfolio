import type { Portfolio } from '../../domain/entities/portfolio'
import type { Locale } from '../../domain/shared/locale'
import { resolveText } from '../../domain/shared/localized'
import type { LinksPageView } from '../dto/links-page-view'
import { mapProfileLink } from './link-mapper'
import { mapUiCopy } from './ui-mapper'

export function toLinksPageView(portfolio: Portfolio, locale: Locale): LinksPageView {
  const title = resolveText(portfolio.links.title, locale)
  const intro = resolveText(portfolio.links.intro, locale)

  return {
    locale,
    meta: {
      // The board has no separate SEO copy: its own title and lead are the
      // best description of it that exists.
      title: `${title} — ${portfolio.profile.name}`,
      description: intro,
      url: portfolio.meta.url,
    },
    ui: mapUiCopy(portfolio.ui, locale),
    brand: portfolio.profile.name,
    title,
    intro,
    links: portfolio.links.items
      .filter((link) => link.published)
      .map((link) => mapProfileLink(link, locale)),
  }
}
