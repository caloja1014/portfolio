import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import type { LinksPageView } from '../../application/dto/links-page-view'
import { PageGrid, PageSection } from '../components/layout/page-grid'
import { SiteHeader } from '../components/layout/site-header'
import { LinksBoard } from '../components/links/links-board'

const TITLE_ID = 'links-title'

/**
 * `/links` — the board on its own page, the address you paste into a bio.
 *
 * It wears the same header, grid and ground as the portfolio, but none of its
 * phases: no kicker, no nav, and the brand links home instead.
 */
export function LinksPage({ view }: { view: LinksPageView }) {
  const { ui } = view

  return (
    <div className="min-h-screen bg-bg">
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        {ui.skipToContent}
      </a>

      <SiteHeader brand={view.brand} brandHref="/" ui={ui} locale={view.locale} />

      <PageGrid>
        <main id="main">
          <PageSection
            labelledBy={TITLE_ID}
            className="pt-[calc(var(--section-y)+22px)] pb-[calc(var(--section-y)+22px)]"
          >
            <h1 id={TITLE_ID} className="text-title">
              {view.title}
            </h1>
            <p className="mt-4 max-w-narrow text-lead">{view.intro}</p>

            <LinksBoard links={view.links} className="mt-9" />

            <p className="mt-10 font-mono text-meta lowercase">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-ink-muted hover:text-ink"
              >
                <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.5} />
                {ui.backToPortfolio}
              </Link>
            </p>
          </PageSection>
        </main>
      </PageGrid>
    </div>
  )
}
