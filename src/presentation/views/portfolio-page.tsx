import {
  primaryContactChannel,
  sectionOfKind,
  type PortfolioView,
} from '../../application/dto/portfolio-view'
import { PageGrid } from '../components/layout/page-grid'
import { SiteHeader } from '../components/layout/site-header'
import { Rule } from '../components/primitives/rule'
import { CapabilitiesSection } from '../components/sections/capabilities-section'
import { CommunitySection } from '../components/sections/community-section'
import { ContactSection } from '../components/sections/contact-section'
import { IntroSection } from '../components/sections/intro-section'
import { StackSection } from '../components/sections/stack-section'
import { TrajectorySection } from '../components/sections/trajectory-section'
import { WorkSection } from '../components/sections/work-section'

/**
 * The page, assembled. Every section reads its own header out of
 * `view.sections`, so the phase numbering is the content's decision, not this
 * file's ordering.
 */
export function PortfolioPage({ view }: { view: PortfolioView }) {
  const { ui, profile } = view
  const contact = sectionOfKind(view, 'contact')
  const bookCall = primaryContactChannel(view)

  return (
    <div className="min-h-screen bg-bg">
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        {ui.skipToContent}
      </a>

      <SiteHeader brand={profile.name} nav={view.nav} ui={ui} locale={view.locale} />

      <PageGrid>
        <main id="main">
          <IntroSection
            section={sectionOfKind(view, 'intro')}
            profile={profile}
            ui={ui}
            bookCallHref={bookCall.href}
          />

          <CapabilitiesSection
            section={sectionOfKind(view, 'capabilities')}
            capabilities={view.capabilities}
            ui={ui}
          />
          <Rule />

          <WorkSection
            section={sectionOfKind(view, 'work')}
            projects={view.projects}
            ui={ui}
          />
          <Rule />

          <CommunitySection
            section={sectionOfKind(view, 'community')}
            community={view.community}
            ui={ui}
          />
          <Rule />

          <TrajectorySection
            section={sectionOfKind(view, 'trajectory')}
            milestones={view.milestones}
            ui={ui}
          />
          <Rule />

          <StackSection section={sectionOfKind(view, 'stack')} stack={view.stack} ui={ui} />
          <Rule />

          <ContactSection
            section={contact}
            contact={view.contact}
            ui={ui}
            primaryChannel={bookCall}
          />
        </main>
      </PageGrid>
    </div>
  )
}
