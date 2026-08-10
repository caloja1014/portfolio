import type { StackGroupId } from '../shared/identifier'
import { sameInEveryLocale, type LocalizedText } from '../shared/localized'

/** One branch of the stack tree. */
export interface StackGroup {
  readonly id: StackGroupId
  readonly label: LocalizedText
  readonly entries: readonly LocalizedText[]
}

/**
 * Most stack entries are product names that read the same in every locale.
 * This keeps those groups terse; a branch with real prose (practices, say)
 * still writes its entries out per locale.
 */
export function technologies(...names: readonly string[]): readonly LocalizedText[] {
  return names.map(sameInEveryLocale)
}
