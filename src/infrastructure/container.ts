import { GetArtifactPage } from '../application/use-cases/get-artifact-page'
import { GetArtifactsPage } from '../application/use-cases/get-artifacts-page'
import { GetLinksPage } from '../application/use-cases/get-links-page'
import { GetPortfolioPage } from '../application/use-cases/get-portfolio-page'
import type { PortfolioRepository } from '../domain/ports/portfolio-repository'
import { StaticPortfolioRepository } from './repositories/static-portfolio.repository'

/**
 * Composition root.
 *
 * The one place that decides which adapter satisfies which port. When content
 * moves to a CMS, this file changes and nothing else does:
 *
 *   const portfolioRepository: PortfolioRepository =
 *     process.env.CMS_URL
 *       ? new HttpPortfolioRepository(process.env.CMS_URL)
 *       : new StaticPortfolioRepository()
 *
 * Everything is instantiated once at module scope: these are stateless
 * objects, and the page builds run inside the same Node process.
 */
const portfolioRepository: PortfolioRepository = new StaticPortfolioRepository()

export const getPortfolioPage = new GetPortfolioPage(portfolioRepository)
export const getLinksPage = new GetLinksPage(portfolioRepository)
export const getArtifactsPage = new GetArtifactsPage(portfolioRepository)
export const getArtifactPage = new GetArtifactPage(portfolioRepository)
