import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { GetStaticProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'

import type { ArtifactsPageView } from '@/src/application/dto/artifact-view'
import { BOARD_GAMES, BOARD_GAMES_COPY } from '@/src/board-games/catalog'
import { LOCALES, toLocale } from '@/src/domain/shared/locale'
import { getArtifactsPage } from '@/src/infrastructure/container'
import { PageGrid, PageSection } from '@/src/presentation/components/layout/page-grid'
import { SiteHeader } from '@/src/presentation/components/layout/site-header'
import { CornerMarks } from '@/src/presentation/components/primitives/corner-marks'
import { Tag, TagRow } from '@/src/presentation/components/primitives/tag'
import { cn } from '@/src/presentation/lib/cn'
import { localePageUrl } from '@/src/presentation/lib/locale-urls'

const PATH = '/board-games'
const TITLE_ID = 'board-games-title'

interface BoardGamesProps {
  /** Reused only for the site chrome: brand, header copy, origin. */
  site: Pick<ArtifactsPageView, 'locale' | 'ui' | 'brand' | 'meta'>
}

/**
 * `/board-games` — the same kind of board as `/artifacts`: site chrome and a
 * grid of cards. The apps it links to are the full-screen part.
 */
export default function BoardGames({ site }: BoardGamesProps) {
  const { locale, ui } = site
  const copy = BOARD_GAMES_COPY[locale]
  const canonical = localePageUrl(site.meta.url, locale, PATH)

  return (
    <div className="min-h-screen bg-bg">
      <Head>
        <title>{`${copy.title} — ${site.brand}`}</title>
        <meta name="description" content={copy.intro} />
        <link rel="canonical" href={canonical} />
        {LOCALES.map((l) => (
          <link key={l} rel="alternate" hrefLang={l} href={localePageUrl(site.meta.url, l, PATH)} />
        ))}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={copy.title} />
        <meta property="og:description" content={copy.intro} />
        <meta property="og:url" content={canonical} />
      </Head>

      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        {ui.skipToContent}
      </a>
      <SiteHeader brand={site.brand} brandHref="/" ui={ui} locale={locale} />

      <PageGrid>
        <main id="main">
          <PageSection
            labelledBy={TITLE_ID}
            className="pt-[calc(var(--section-y)+22px)] pb-[calc(var(--section-y)+22px)]"
          >
            <h1 id={TITLE_ID} className="text-title">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-narrow text-lead">{copy.intro}</p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {BOARD_GAMES.map((game) => (
                <Link
                  key={game.slug}
                  href={`${PATH}/${game.slug}`}
                  className={cn(
                    'blueprint group flex flex-col gap-3 p-5 text-ink-secondary transition-colors hover:border-frame-accent sm:p-6',
                    game.featured ? 'border-frame-accent' : 'border-frame',
                  )}
                >
                  <CornerMarks />
                  <div className="flex items-center justify-between gap-3 font-mono text-meta-sm lowercase text-ink-muted">
                    <span>{copy.open}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.5}
                      className="shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-400"
                    />
                  </div>
                  <h3 className="font-heading text-card text-ink transition-colors group-hover:text-accent-300">
                    {game.title}
                  </h3>
                  <p className="text-body">{game.summary[locale]}</p>
                  <TagRow className="mt-auto pt-1">
                    {game.tags[locale].map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </TagRow>
                </Link>
              ))}
            </div>

            <p className="mt-10 font-mono text-meta lowercase">
              <Link href="/" className="inline-flex items-center gap-2 text-ink-muted hover:text-ink">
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

export const getStaticProps: GetStaticProps<BoardGamesProps> = async ({ locale }) => {
  const { ui, brand, meta, locale: resolved } = await getArtifactsPage.execute({
    locale: toLocale(locale),
  })
  return { props: { site: { ui, brand, meta, locale: resolved } } }
}
