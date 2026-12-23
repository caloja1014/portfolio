# Design import

This site is an implementation of **Carlos Loja - Portfolio** from the Claude
Design project `13593d73-dc74-46cd-9ad0-c9207159ac1d`, which consumes the
**Industry** design system (`db984265-83b7-458b-9f55-9b1aa14a013b`).

## What came from where

| Design source | Lands in |
| --- | --- |
| `_ds/industry-…/styles.css` (`:root` tokens) | `styles/tokens.css` |
| `_ds/industry-…/styles.css` (component layer) | `@layer components` in `styles/globals.css` |
| `Carlos Loja - Portfolio.dc.html` (copy) | `src/infrastructure/content/*.content.ts` |
| `Carlos Loja - Portfolio.dc.html` (layout) | `src/presentation/components/sections/*` |
| `uploads/*` | `public/images/**` — **not yet imported**, see below |

Two deliberate departures from the design file:

- **Nav numbering.** The design's header reads `02 work · 03 community ·
  04 track · 05 contact`, but the body numbers contact as phase 06. Nav entries
  are now derived from each section's `phase`, and `stack` joins the nav, so the
  sequence runs 02–06 with no gap and the two can no longer disagree.
- **A `/links` page.** Not in the design file — added afterwards, mirroring
  [linktr.ee/caloja.dev](https://linktr.ee/caloja.dev) as blueprint rows. It is
  a route of its own rather than a phase of the home document, so the home page
  is unchanged and its phases still run 00–06.
- **Responsive behaviour.** The design is a fixed desktop composition. The rail,
  gutters and vertical beat are tokens that shrink at `md`, headline sizes are
  fluid `clamp()` steps, multi-column grids collapse, and the header nav becomes
  a Radix `Dialog` sheet below `md`.

## Photographs

The six uploads are not in this repo. `public/images/` currently holds
placeholder plates drawn by `scripts/generate-image-placeholders.mjs` at the
exact intrinsic sizes the content registry declares, so the layout is already
correct.

To finish the import, download each upload from the design project and
overwrite the file at the target path — no code changes needed.

| Design upload | Target path | Size |
| --- | --- | --- |
| `4188E3B2-0AE1-4144-8FB1-2AAAF3FBA2A9_1_105_c.jpeg` | `public/images/space-apps/stage-flag.jpg` | 1600×1200 |
| `4A21B137-E21F-41E7-A907-3A5957BD511B_1_105_c.jpeg` | `public/images/space-apps/best-storytelling.jpg` | 1600×1200 |
| `C48C58DE-0D0B-449D-8901-F0645BC9BC80_1_105_c.jpeg` | `public/images/space-apps/nasa-insignia.jpg` | 1600×1200 |
| `Build with AI Cuenca 2026.jpg` | `public/images/community/build-with-ai-cuenca-2026.jpg` | 2400×900 |
| `6E1ED8C9-B529-473B-AD55-FC5C12C880CF_1_105_c.jpeg` | `public/images/community/gdg-auditorium.jpg` | 1600×1067 |
| `49025938-EE84-4CAE-B4D6-4331BB51668D_1_105_c.jpeg` | `public/images/community/devfest-organizers.jpg` | 1600×1067 |

If a replacement has different intrinsic dimensions, update `width` / `height`
in `src/infrastructure/content/images.content.ts` to match — they drive the
responsive `srcset`. The `focalPoint` in the same file is what the crop
protects; it is carried over from the design's `object-position`.

## Things to review

- `SITE_ORIGIN` in `src/infrastructure/content/site.content.ts` is
  `https://www.caloja.dev`. Production is on Vercel and the bare `caloja.dev`
  redirects to `www`, so `www` is the canonical host. It drives the canonical,
  `hreflang` and sitemap URLs; keep `public/robots.txt` in step with it.
- The phone number is kept in `contact.content.ts` with `published: false`, so
  it is filtered out by the mapper and appears in neither the rendered footer
  nor the page's JSON payload. Email is the only contact channel published;
  both "Book a call" buttons point at it. Flip the flag to bring it back.
- The links board in `links.content.ts` carries LinkedIn, GitHub, Strava, email
  and the resume. The Linktree's own "Portfolio" entry is left out — the home
  page is that destination. **Instagram is on the Linktree but its URL could
  not be read off the page**; add it as one more entry once you have the
  handle.
- Nothing on the home page links to `/links`, by request. The page is reachable
  by URL and carries its own canonical and `hreflang` tags, but it has no
  inbound link, so search engines will not discover it on their own. Adding one
  is a single entry in the contact footer if you ever want it crawled.
- The Spanish copy is a first pass written during the import. The English is
  the design's own wording.
- The footer year comes from `new Date().getFullYear()` at build time.
