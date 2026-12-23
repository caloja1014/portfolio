import Head from 'next/head'

import { Flip7App } from '@/src/board-games/flip7/flip7-app'
import { THEME_CSS } from '@/src/board-games/flip7/theme'

export default function Flip7Route() {
  return (
    <>
      <Head>
        <title>Flip 7 score keeper — Normal &amp; Vengeance</title>
        <meta
          name="description"
          content="A full-screen Flip 7 score keeper with Normal and Vengeance modes. Players and scores are saved only in your browser."
        />
        <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
        <meta name="robots" content="index,follow" />
      </Head>
      <Flip7App />
    </>
  )
}
