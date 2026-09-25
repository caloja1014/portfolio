import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import type { ArtifactsPageView } from '../../application/dto/artifact-view'
import { ArtifactsGrid } from '../components/artifacts/artifacts-grid'
import { PageGrid, PageSection } from '../components/layout/page-grid'
import { SiteHeader } from '../components/layout/site-header'

const TITLE_ID = 'artifacts-title'

/**
 * `/artifacts` — every published artifact, on its own page the same way
 * `/links` is: not a phase of the home document, an address of its own.
 */
export function ArtifactsPage({ view }: { view: ArtifactsPageView }) {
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

            <ArtifactsGrid artifacts={view.artifacts} className="mt-9" />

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
