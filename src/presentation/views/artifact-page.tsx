import type { CSSProperties } from 'react'

import type { ArtifactPageView } from '../../application/dto/artifact-view'
import { ARTIFACT_COMPONENTS } from '../components/artifacts/registry'
import { AppShell } from '../components/layout/app-shell'
import { LocaleSwitch } from '../components/primitives/locale-switch'
import { Tag, TagRow } from '../components/primitives/tag'

/**
 * The artifacts are light-UI tools (each brings its own light surface), so
 * the full-screen frame is a light ground too — the one place the site
 * leaves its night ground, the way the board games bring their own table.
 */
const GROUND = {
  background: '#f4f5f7',
  color: '#1a1a1a',
  // The shared locale switch and tags read the site's tokens, which are
  // light-on-dark; re-point them for this light ground rather than forking them.
  '--color-text': '#1a1a1a',
  '--color-text-secondary': '#3c4145',
  '--color-text-muted': '#5b6b7a',
  '--color-text-faint': '#5b6b7a',
  '--color-frame': 'rgb(26 26 26 / 0.3)',
  '--color-frame-strong': 'rgb(26 26 26 / 0.5)',
  '--color-surface': '#e9ecef',
} as CSSProperties
const ACCENT = '#0d6e5a'
const MUTED = '#5b6b7a'

/**
 * `/artifacts/[slug]` — one artifact, full screen, with its explanation
 * beside it. On a wide screen the tool and the "How it works" panel are two
 * columns that scroll independently; on a phone the panel follows the tool
 * and a header link jumps to it. The panel is real HTML in both layouts, so
 * the page carries indexable text even though the tool is interactive.
 */
export function ArtifactPage({ view }: { view: ArtifactPageView }) {
  const { ui, artifact } = view
  const Tool = ARTIFACT_COMPONENTS[artifact.component]

  return (
    <AppShell
      backHref={view.boardHref}
      backLabel={ui.backToArtifacts}
      title={artifact.title}
      titleTag="h1"
      style={GROUND}
      scroll={false}
      actions={
        <>
          <a
            href="#how-it-works"
            className="inline-flex min-h-[44px] items-center rounded-full border-2 px-3 font-semibold text-inherit lg:hidden"
            style={{ borderColor: ACCENT, color: ACCENT }}
          >
            {ui.howItWorks}
          </a>
          <LocaleSwitch
            locales={ui.locales}
            current={view.locale}
            label={ui.localeGroupLabel}
            className="[&_button]:min-h-[44px] [&_button]:min-w-[44px]"
          />
        </>
      }
    >
      <div className="h-full overflow-y-auto scroll-smooth lg:flex lg:overflow-hidden">
        <section
          aria-label={artifact.title}
          className="min-w-0 lg:h-full lg:flex-1 lg:overflow-y-auto"
        >
          {Tool === undefined ? null : <Tool />}
        </section>

        <aside
          id="how-it-works"
          aria-labelledby="how-it-works-title"
          className="border-t-2 px-5 py-8 lg:h-full lg:w-[400px] lg:shrink-0 lg:overflow-y-auto lg:border-l-2 lg:border-t-0"
          style={{ background: '#ffffff', borderColor: '#d9dee4' }}
        >
          <h2 id="how-it-works-title" className="font-heading text-[1.5rem] font-bold leading-tight text-inherit">
            {ui.howItWorks}
          </h2>
          <ol className="mt-4 flex flex-col gap-4">
            {artifact.howItWorks.map((step, index) => (
              <li key={step.slice(0, 32)} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-meta font-bold"
                  style={{ background: ACCENT, color: '#ffffff' }}
                >
                  {index + 1}
                </span>
                <span className="text-body">{step}</span>
              </li>
            ))}
          </ol>

          <h2 className="mt-9 font-heading text-[1.25rem] font-bold leading-tight text-inherit">
            {ui.aboutThisTool}
          </h2>
          <p className="mt-2 text-body font-semibold">{artifact.summary}</p>
          <div className="mt-3 flex flex-col gap-3 text-body" style={{ color: MUTED }}>
            {artifact.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <TagRow className="mt-5">
            {artifact.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagRow>
        </aside>
      </div>
    </AppShell>
  )
}
