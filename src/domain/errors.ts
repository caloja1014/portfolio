/** Base for anything the domain or its adapters can fail with. */
export class DomainError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options)
    this.name = new.target.name
  }
}

/** A content source could not produce a portfolio. */
export class ContentUnavailableError extends DomainError {
  constructor(source: string, options?: { cause?: unknown }) {
    super(`Portfolio content is unavailable from "${source}".`, options)
  }
}

/** A content source produced a portfolio that does not satisfy the contract. */
export class ContentIntegrityError extends DomainError {
  constructor(detail: string) {
    super(`Portfolio content failed its integrity check: ${detail}`)
  }
}
