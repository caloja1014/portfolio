import type { GetStaticProps } from 'next'
import Head from 'next/head'

import type { LinksPageView } from '@/src/application/dto/links-page-view'
import { LOCALES, toLocale } from '@/src/domain/shared/locale'
import { getLinksPage } from '@/src/infrastructure/container'
import { localePageUrl } from '@/src/presentation/lib/locale-urls'
import { LinksPage } from '@/src/presentation/views/links-page'

const PATH = '/links'

interface LinksProps {
  view: LinksPageView
}

export default function Links({ view }: LinksProps) {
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
        <meta property="og:type" content="profile" />
        <meta property="og:title" content={view.meta.title} />
        <meta property="og:description" content={view.meta.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={view.locale.replace('-', '_')} />
        <meta name="twitter:card" content="summary" />
      </Head>
      <LinksPage view={view} />
    </>
  )
}

export const getStaticProps: GetStaticProps<LinksProps> = async ({ locale }) => {
  const view = await getLinksPage.execute({ locale: toLocale(locale) })
  return { props: { view } }
}
