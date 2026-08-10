import type { GetStaticProps } from 'next'
import Head from 'next/head'

import type { PortfolioView } from '@/src/application/dto/portfolio-view'
import { LOCALES, toLocale } from '@/src/domain/shared/locale'
import { getPortfolioPage } from '@/src/infrastructure/container'
import { localeHomeUrl } from '@/src/presentation/lib/locale-urls'
import { PortfolioPage } from '@/src/presentation/views/portfolio-page'

interface HomeProps {
  view: PortfolioView
}

export default function Home({ view }: HomeProps) {
  const canonical = localeHomeUrl(view.meta.url, view.locale)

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
            href={localeHomeUrl(view.meta.url, locale)}
          />
        ))}
        <meta property="og:type" content="profile" />
        <meta property="og:title" content={view.meta.title} />
        <meta property="og:description" content={view.meta.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={view.locale.replace('-', '_')} />
        <meta name="twitter:card" content="summary" />
      </Head>
      <PortfolioPage view={view} />
    </>
  )
}

/*
 * The whole Next data layer for this page: narrow the locale, ask the use
 * case, hand the result over. Everything else lives behind the container.
 */
export const getStaticProps: GetStaticProps<HomeProps> = async ({ locale }) => {
  const view = await getPortfolioPage.execute({ locale: toLocale(locale) })
  return { props: { view } }
}
