import type { Portfolio } from '../entities/portfolio'

/**
 * The seam between the site and wherever its content lives.
 *
 * Today the only implementation reads typed modules that ship with the build
 * (`StaticPortfolioRepository`). Moving to a CMS, a database or an HTTP API
 * means writing one more implementation of this interface and changing the one
 * line in `src/infrastructure/container.ts` that picks it — no page, section or
 * component changes, because nothing above this line knows where content came
 * from. That is why the method is async even though the static source is not.
 */
export interface PortfolioRepository {
  getPortfolio(): Promise<Portfolio>
}
