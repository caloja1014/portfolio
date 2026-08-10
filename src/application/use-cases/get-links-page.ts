import type { PortfolioRepository } from '../../domain/ports/portfolio-repository'
import type { Locale } from '../../domain/shared/locale'
import type { LinksPageView } from '../dto/links-page-view'
import { toLinksPageView } from '../mappers/links-page-mapper'
import { assertPortfolioIntegrity } from '../services/portfolio-integrity'

export interface GetLinksPageInput {
  readonly locale: Locale
}

/** The `/links` counterpart to `GetPortfolioPage`, over the same repository. */
export class GetLinksPage {
  constructor(private readonly repository: PortfolioRepository) {}

  async execute(input: GetLinksPageInput): Promise<LinksPageView> {
    const portfolio = await this.repository.getPortfolio()
    assertPortfolioIntegrity(portfolio)
    return toLinksPageView(portfolio, input.locale)
  }
}
