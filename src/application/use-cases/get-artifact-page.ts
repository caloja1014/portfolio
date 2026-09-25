import type { PortfolioRepository } from '../../domain/ports/portfolio-repository'
import type { Locale } from '../../domain/shared/locale'
import type { ArtifactPageView } from '../dto/artifact-view'
import { toArtifactPageView } from '../mappers/artifact-page-mapper'
import { assertPortfolioIntegrity } from '../services/portfolio-integrity'

export interface GetArtifactPageInput {
  readonly slug: string
  readonly locale: Locale
}

/** One artifact's detail page — `/artifacts/[slug]`. */
export class GetArtifactPage {
  constructor(private readonly repository: PortfolioRepository) {}

  async execute(input: GetArtifactPageInput): Promise<ArtifactPageView | null> {
    const portfolio = await this.repository.getPortfolio()
    assertPortfolioIntegrity(portfolio)
    return toArtifactPageView(portfolio, input.slug, input.locale)
  }

  /** Every published artifact's slug, for `getStaticPaths`. */
  async publishedSlugs(): Promise<readonly string[]> {
    const portfolio = await this.repository.getPortfolio()
    return portfolio.artifacts.items
      .filter((artifact) => artifact.published)
      .map((artifact) => artifact.slug)
  }
}
