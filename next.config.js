/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `next build` and `next dev` share a build directory, so building while the
  // dev server is running can leave it serving stale modules. `npm run
  // build:check` points a verification build at its own directory instead.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Keep in step with `LOCALES` / `DEFAULT_LOCALE` in
  // src/domain/shared/locale.ts — that constant types the content, this one
  // routes it.
  i18n: {
    defaultLocale: 'en-US',
    locales: ['en-US', 'es-ES'],
  },
}

module.exports = nextConfig
