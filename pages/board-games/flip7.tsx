import type { GetStaticProps } from 'next'
import Head from 'next/head'

import type { ArtifactsPageView } from '@/src/application/dto/artifact-view'
import { FLIP7_COPY } from '@/src/board-games/flip7/copy'
import { Flip7App } from '@/src/board-games/flip7/flip7-app'
import { SAVED_GAME_SCRIPT, THEME_CSS } from '@/src/board-games/flip7/theme'
import { LOCALES, toLocale } from '@/src/domain/shared/locale'
import { getArtifactsPage } from '@/src/infrastructure/container'
import { localePageUrl } from '@/src/presentation/lib/locale-urls'

const PATH = '/board-games/flip7'

interface Flip7Props {
  /** Reused only for the site origin, brand and the resolved locale. */
  site: Pick<ArtifactsPageView, 'locale' | 'brand' | 'meta'>
}

export default function Flip7Route({ site }: Flip7Props) {
  const { locale } = site
  const { seo } = FLIP7_COPY[locale]
  const canonical = localePageUrl(site.meta.url, locale, PATH)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Flip 7 score keeper',
    description: seo.description,
    url: canonical,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any (runs in the browser)',
    author: { '@type': 'Person', name: site.brand },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage: locale,
  }

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href={canonical} />
        {LOCALES.map((l) => (
          <link key={l} rel="alternate" hrefLang={l} href={localePageUrl(site.meta.url, l, PATH)} />
        ))}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={locale.replace('-', '_')} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: SAVED_GAME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <Flip7App />
    </>
  )
}

export const getStaticProps: GetStaticProps<Flip7Props> = async ({ locale }) => {
  const { brand, meta, locale: resolved } = await getArtifactsPage.execute({
    locale: toLocale(locale),
  })
  return { props: { site: { brand, meta, locale: resolved } } }
}
