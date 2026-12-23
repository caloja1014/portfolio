import type { UiCopy } from '../../domain/entities/site'
import type { ProjectStatus } from '../../domain/entities/work'
import { LOCALES, type Locale } from '../../domain/shared/locale'
import { resolveText } from '../../domain/shared/localized'
import type { UiCopyView } from '../dto/portfolio-view'

const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'live',
  'delivered',
  'shipped',
  'ongoing',
  'archived',
]

/** Shared by every page: both views carry the same interface vocabulary. */
export function mapUiCopy(ui: UiCopy, locale: Locale): UiCopyView {
  const projectStatus = Object.fromEntries(
    PROJECT_STATUSES.map((status) => [status, resolveText(ui.projectStatus[status], locale)]),
  ) as Record<ProjectStatus, string>

  return {
    bookCall: resolveText(ui.bookCall, locale),
    downloadResume: resolveText(ui.downloadResume, locale),
    statusPrefix: resolveText(ui.statusPrefix, locale),
    present: resolveText(ui.present, locale),
    openMenu: resolveText(ui.openMenu, locale),
    closeMenu: resolveText(ui.closeMenu, locale),
    menuTitle: resolveText(ui.menuTitle, locale),
    localeGroupLabel: resolveText(ui.localeGroupLabel, locale),
    skipToContent: resolveText(ui.skipToContent, locale),
    phaseLabel: resolveText(ui.phaseLabel, locale),
    backToPortfolio: resolveText(ui.backToPortfolio, locale),
    backToArtifacts: resolveText(ui.backToArtifacts, locale),
    howItWorks: resolveText(ui.howItWorks, locale),
    aboutThisTool: resolveText(ui.aboutThisTool, locale),
    projectStatus,
    locales: LOCALES.map((candidate) => ({
      locale: candidate,
      code: ui.localeCode[candidate],
      name: ui.localeName[candidate],
    })),
  }
}
