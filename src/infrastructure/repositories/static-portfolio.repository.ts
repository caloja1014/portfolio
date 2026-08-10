import type { Portfolio } from '../../domain/entities/portfolio'
import type { PortfolioRepository } from '../../domain/ports/portfolio-repository'
import { portfolioContent } from '../content'

/**
 * Reads the content that ships with the build.
 *
 * The async signature is not decoration: it is the shape every other source
 * will have, so swapping this for an HTTP or CMS adapter changes no caller.
 */
export class StaticPortfolioRepository implements PortfolioRepository {
  constructor(private readonly content: Portfolio = portfolioContent) {}

  async getPortfolio(): Promise<Portfolio> {
    return this.content
  }
}
