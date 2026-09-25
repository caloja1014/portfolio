import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import type { ArtifactPageView } from '../../application/dto/artifact-view'
import { ArtifactEmbed } from '../components/artifacts/artifact-embed'
import { PageGrid, PageSection } from '../components/layout/page-grid'
import { SiteHeader } from '../components/layout/site-header'
import { Tag, TagRow } from '../components/primitives/tag'

const TITLE_ID = 'artifact-title'

/**
 * `/artifacts/[slug]` — one artifact, live. The description paragraphs
 * render as static HTML above the embed, so the page carries real indexable
 * text even where the tool itself is an interactive widget.
 */
export function ArtifactPage({ view }: { view: ArtifactPageView }) {
  const { ui, artifact } = view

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
            <p className="font-mono text-meta lowercase">
              <Link
                href={view.boardHref}
                className="inline-flex items-center gap-2 text-ink-muted hover:text-ink"
              >
                <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.5} />
                {ui.backToArtifacts}
              </Link>
            </p>

            <p className="mt-5 font-mono text-meta uppercase tracking-kicker text-ink-faint">
              {artifact.kindLabel}
            </p>

            <h1 id={TITLE_ID} className="mt-2 text-title">
              {artifact.title}
            </h1>
            <p className="mt-4 max-w-narrow text-lead">{artifact.summary}</p>

            <div className="mt-5 flex max-w-wide flex-col gap-3 text-body">
              {artifact.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <TagRow className="mt-5">
              {artifact.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </TagRow>

            <ArtifactEmbed component={artifact.component} className="mt-8" />
          </PageSection>
        </main>
      </PageGrid>
    </div>
  )
}
