import type { PortfolioRepository } from '../../domain/ports/portfolio-repository'
import type { Locale } from '../../domain/shared/locale'
import type { ArtifactsPageView } from '../dto/artifact-view'
import { toArtifactsPageView } from '../mappers/artifacts-page-mapper'
import { assertPortfolioIntegrity } from '../services/portfolio-integrity'

export interface GetArtifactsPageInput {
  readonly locale: Locale
}

/** The `/artifacts` counterpart to `GetLinksPage`, over the same repository. */
export class GetArtifactsPage {
  constructor(private readonly repository: PortfolioRepository) {}

  async execute(input: GetArtifactsPageInput): Promise<ArtifactsPageView> {
    const portfolio = await this.repository.getPortfolio()
    assertPortfolioIntegrity(portfolio)
    return toArtifactsPageView(portfolio, input.locale)
  }
}
