import type { PortfolioRepository } from '../../domain/ports/portfolio-repository'
import type { Locale } from '../../domain/shared/locale'
import type { PortfolioView } from '../dto/portfolio-view'
import { toPortfolioView } from '../mappers/portfolio-mapper'
import { assertPortfolioIntegrity } from '../services/portfolio-integrity'

export interface GetPortfolioPageInput {
  readonly locale: Locale
}

/**
 * Fetch the portfolio, check it, and hand back exactly what one locale of the
 * page needs. This is the only entry point `getStaticProps` calls, so the
 * amount of logic living in the Next layer stays at zero.
 */
export class GetPortfolioPage {
  constructor(private readonly repository: PortfolioRepository) {}

  async execute(input: GetPortfolioPageInput): Promise<PortfolioView> {
    const portfolio = await this.repository.getPortfolio()
    assertPortfolioIntegrity(portfolio)
    return toPortfolioView(portfolio, input.locale)
  }
}
