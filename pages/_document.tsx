import { Head, Html, Main, NextScript, type DocumentProps } from 'next/document'

import { DEFAULT_LOCALE } from '@/src/domain/shared/locale'

export default function Document(props: DocumentProps) {
  // Next resolves the active locale into the page payload; reading it here is
  // what keeps `lang` honest on the Spanish routes.
  const locale = props.__NEXT_DATA__.locale ?? DEFAULT_LOCALE

  return (
    // The Industry system is authored on a light ground; this site runs it
    // reversed. See the `[data-theme="night"]` block in styles/tokens.css.
    <Html lang={locale} data-theme="night">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
