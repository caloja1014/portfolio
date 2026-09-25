import type { GetStaticProps } from 'next'
import Head from 'next/head'

import type { ArtifactsPageView } from '@/src/application/dto/artifact-view'
import { LOCALES, toLocale } from '@/src/domain/shared/locale'
import { getArtifactsPage } from '@/src/infrastructure/container'
import { localePageUrl } from '@/src/presentation/lib/locale-urls'
import { ArtifactsPage } from '@/src/presentation/views/artifacts-page'

const PATH = '/artifacts'

interface ArtifactsProps {
  view: ArtifactsPageView
}

export default function Artifacts({ view }: ArtifactsProps) {
  const canonical = localePageUrl(view.meta.url, view.locale, PATH)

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
            href={localePageUrl(view.meta.url, locale, PATH)}
          />
        ))}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={view.meta.title} />
        <meta property="og:description" content={view.meta.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={view.locale.replace('-', '_')} />
        <meta name="twitter:card" content="summary" />
      </Head>
      <ArtifactsPage view={view} />
    </>
  )
}

export const getStaticProps: GetStaticProps<ArtifactsProps> = async ({ locale }) => {
  const view = await getArtifactsPage.execute({ locale: toLocale(locale) })
  return { props: { view } }
}
