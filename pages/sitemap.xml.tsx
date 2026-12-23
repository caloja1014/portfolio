import type { GetServerSideProps } from 'next'

import { LOCALES } from '@/src/domain/shared/locale'
import { getArtifactPage } from '@/src/infrastructure/container'
import { SITE_ORIGIN } from '@/src/infrastructure/content/site.content'
import { localePageUrl } from '@/src/presentation/lib/locale-urls'

const STATIC_PATHS = ['/', '/links', '/artifacts', '/board-games', '/board-games/flip7']

function urlEntry(path: string): string {
  const alternates = LOCALES.map(
    (locale) =>
      `<xhtml:link rel="alternate" hreflang="${locale}" href="${localePageUrl(SITE_ORIGIN, locale, path)}" />`,
  ).join('')

  return `<url><loc>${localePageUrl(SITE_ORIGIN, LOCALES[0], path)}</loc>${alternates}</url>`
}

async function buildSitemap(): Promise<string> {
  const artifactSlugs = await getArtifactPage.publishedSlugs()
  const paths = [...STATIC_PATHS, ...artifactSlugs.map((slug) => `/artifacts/${slug}`)]

  const body = paths.map(urlEntry).join('')

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`
}

/** Never rendered: `getServerSideProps` writes the XML response and short-circuits. */
export default function Sitemap() {
  return null
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const xml = await buildSitemap()
  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
  res.write(xml)
  res.end()
  return { props: {} }
}
