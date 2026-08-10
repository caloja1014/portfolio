/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep in step with `LOCALES` / `DEFAULT_LOCALE` in
  // src/domain/shared/locale.ts — that constant types the content, this one
  // routes it.
  i18n: {
    defaultLocale: 'en-US',
    locales: ['en-US', 'es-ES'],
  },
}

module.exports = nextConfig
