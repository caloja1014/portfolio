# Carlos Loja — portfolio

A portfolio built on the **Industry** design system, in Next.js 16 (Pages
Router) with TypeScript, Tailwind and Radix UI primitives. Published in `en-US`
and `es-ES`.

| Route | What it is |
| --- | --- |
| `/` | the portfolio — one page, seven numbered phases |
| `/links` | the links board, the address to paste into a bio |

```bash
npm run dev      # http://localhost:3000  (Spanish at /es-ES)
npm run build
npm run lint
npm run images:placeholders   # redraw the stand-in photographs
```

## Architecture

The code is arranged in four layers, and the dependency arrow only ever points
inward. Nothing in `domain` or `application` imports React, Next or Tailwind.

```text
src/
├── domain/            entities, value objects, and the repository port
│   ├── entities/        Portfolio, Project, Milestone, Profile, …
│   ├── shared/          Locale, LocalizedText, Identifier, DateRange
│   └── ports/           PortfolioRepository — the seam to any content source
├── application/       use cases and the locale-resolved view model
│   ├── dto/             PortfolioView, LinksPageView — plain JSON, safe for props
│   ├── mappers/         Portfolio × Locale → one page's view
│   ├── services/        date formatting, content integrity checks
│   └── use-cases/       GetPortfolioPage, GetLinksPage
├── infrastructure/    adapters
│   ├── content/         the typed content, one module per section
│   ├── repositories/    StaticPortfolioRepository
│   └── container.ts     composition root
└── presentation/      React
    ├── components/      primitives/ · layout/ · sections/ · links/
    ├── views/           PortfolioPage, LinksPage
    └── lib/
```

Each page gets its own use case and its own view, so `/` never carries the
links board in its payload and `/links` never carries the portfolio.
`pages/index.tsx` holds the entire Next data layer for the home page:

```ts
export const getStaticProps: GetStaticProps<HomeProps> = async ({ locale }) => {
  const view = await getPortfolioPage.execute({ locale: toLocale(locale) })
  return { props: { view } }
}
```

### Content, and moving it off the build

All copy lives in `src/infrastructure/content` as `LocalizedText` — a record
that is **total over the supported locales**, so adding a locale to
`LOCALES` turns every untranslated string into a compile error instead of a
silent fallback. Components never see it: the mapper collapses the aggregate to
one locale before it reaches React.

To serve content from a CMS or an API, implement `PortfolioRepository` and
change the one line in `src/infrastructure/container.ts` that picks the
adapter. No page, section or component changes — that is the reason for the
port, the async signature on a synchronous source, and the integrity checks in
`assertPortfolioIntegrity`, which fail the build loudly if a remote payload
drops a section or repeats a phase number.

### Design system

Tokens are ported from the Industry design system into `styles/tokens.css` and
surfaced as Tailwind utilities in `tailwind.config.js`, so the CSS variables
stay the single source of truth. The system's component classes (`.blueprint`,
`.duotone`, `.btn`, `.tag`, `.seg`, `.dialog`) live in the `@layer components`
block of `styles/globals.css`; React components wear those classes and add
layout with utilities.

Industry is authored on a light ground. This site runs it reversed — steel on
ink — via the `[data-theme="night"]` block in `tokens.css`, set on `<html>` in
`pages/_document.tsx`. Only the ground-dependent roles are redefined; the tonal
ramps, type and density scales are shared.

### Radix primitives

| Primitive | Used for |
| --- | --- |
| `Slot` / `Slottable` | `Button`'s `asChild`, so a link can be a button |
| `NavigationMenu` | the desktop header nav |
| `Dialog` | the mobile nav sheet |
| `ToggleGroup` | the `en \| es` locale switch |
| `AspectRatio` | every photograph's crop |
| `Separator` | the hairlines that draw the grid |

## Photographs

The images in `public/images/` are generated placeholders. See
[`docs/design-import.md`](docs/design-import.md) for the mapping back to the
design project's uploads and how to swap them in.
