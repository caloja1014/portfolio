import type {
  ContactChannelView,
  ContactView,
  SectionView,
  UiCopyView,
} from '../../../application/dto/portfolio-view'
import { PageSection } from '../layout/page-grid'
import { Button } from '../primitives/button'
import { Kicker } from '../primitives/kicker'

export interface ContactSectionProps {
  section: SectionView
  contact: ContactView
  ui: UiCopyView
  /** Resolved once by the page, so both call-to-actions point at one address. */
  primaryChannel: ContactChannelView & { href: string }
}

export function ContactSection({
  section,
  contact,
  ui,
  primaryChannel,
}: ContactSectionProps) {
  const secondary = contact.channels.filter((channel) => !channel.primary)

  const kickerId = `${section.id}-kicker`

  return (
    <PageSection
      id={section.id}
      labelledBy={kickerId}
      className="pb-[calc(var(--section-y)+22px)]"
    >
      <Kicker
        id={kickerId}
        phaseWord={ui.phaseLabel}
        phase={section.phase}
        label={section.kicker}
      />

      <h2 className="mt-6 max-w-[20ch] text-title">{contact.headline}</h2>
      <p className="mt-4 max-w-narrow text-[1.0625rem] leading-[1.6]">{contact.body}</p>

      <div className="mt-7 flex flex-wrap items-center gap-3.5">
        <Button asChild variant="primary" size="xl" className="px-[30px]">
          <a href={primaryChannel.href}>{ui.bookCall}</a>
        </Button>
        <Button asChild variant="secondary" size="xl" className="px-6">
          <a href={primaryChannel.href}>{primaryChannel.label}</a>
        </Button>
      </div>

      <footer className="mt-8 flex flex-wrap items-center gap-x-[22px] gap-y-2 border-t border-divider pt-6 font-mono text-[0.78125rem] lowercase text-ink-muted">
        {secondary.map((channel) =>
          channel.href === null ? (
            <span key={channel.id}>{channel.label}</span>
          ) : (
            <a
              key={channel.id}
              href={channel.href}
              {...(channel.href.startsWith('http')
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
            >
              {channel.label}
            </a>
          ),
        )}
        <span className="sm:ml-auto">{contact.copyright}</span>
      </footer>
    </PageSection>
  )
}
