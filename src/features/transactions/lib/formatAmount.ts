import type { TransactionType } from '../model/types'

/**
 * Formats a monetary amount with an optional "+" prefix for Payment (top-up) types.
 * Credits (expenses) have no prefix.
 */
export function formatAmount(amount: number, type: TransactionType): string {
  const sign = type === 'Payment' ? '+' : ''
  return `${sign}$${amount.toFixed(2)}`
}
