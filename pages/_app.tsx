import '@/styles/globals.css'

import type { AppProps } from 'next/app'
import Head from 'next/head'
import { Barlow, Barlow_Condensed } from 'next/font/google'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
})

/*
 * The design system's type tokens, pointed at the self-hosted families.
 *
 * They are declared on `html:root` rather than on a wrapper element for two
 * reasons: Radix portals (the mobile nav sheet) mount on `document.body`,
 * outside any wrapper, and the extra element selector puts the declaration
 * ahead of the fallbacks in `tokens.css` regardless of stylesheet order.
 */
const fontTokens = `html:root{--font-body:${barlow.style.fontFamily},system-ui,sans-serif;--font-heading:${barlowCondensed.style.fontFamily},system-ui,sans-serif}`

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style dangerouslySetInnerHTML={{ __html: fontTokens }} />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
