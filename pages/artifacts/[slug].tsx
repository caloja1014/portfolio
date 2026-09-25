import type { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'

import type { ArtifactPageView } from '@/src/application/dto/artifact-view'
import { LOCALES, toLocale } from '@/src/domain/shared/locale'
import { getArtifactPage } from '@/src/infrastructure/container'
import { localePageUrl } from '@/src/presentation/lib/locale-urls'
import { ArtifactPage } from '@/src/presentation/views/artifact-page'

interface ArtifactProps {
  view: ArtifactPageView
}

export default function ArtifactRoute({ view }: ArtifactProps) {
  const path = `/artifacts/${view.artifact.slug}`
  const canonical = localePageUrl(view.meta.url, view.locale, path)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: view.artifact.title,
    description: view.artifact.summary,
    url: canonical,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any (runs in the browser)',
    author: { '@type': 'Person', name: view.brand },
    datePublished: view.artifact.publishedAt,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage: view.locale,
  }

  return (
    <>
      <Head>
        <title>{view.meta.title}</title>
        <meta name="description" content={view.meta.description} />
        <link rel="canonical" href={canonical} />
        {LOCALES.map((locale) => (
          <link
            key={locale}
            rel="alternate"
            hrefLang={locale}
            href={localePageUrl(view.meta.url, locale, path)}
          />
        ))}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={view.meta.title} />
        <meta property="og:description" content={view.meta.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={view.locale.replace('-', '_')} />
        <meta name="twitter:card" content="summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <ArtifactPage view={view} />
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = await getArtifactPage.publishedSlugs()
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: 'blocking',
  }
}

export const getStaticProps: GetStaticProps<ArtifactProps> = async ({ params, locale }) => {
  const slug = params?.slug
  if (typeof slug !== 'string') return { notFound: true }

  const view = await getArtifactPage.execute({ slug, locale: toLocale(locale) })
  if (view === null) return { notFound: true }

  return { props: { view } }
}
