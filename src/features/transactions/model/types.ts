export type TransactionType = 'Payment' | 'Credit'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  transactionName: string
  transactionDescription: string
  /** ISO 8601 date string */
  date: string
  pending: boolean
  /** Name of another cardholder who performed this transaction */
  authorizedUser?: string
  /** Key into the shared iconMap */
  icon: string
  /** Display label for the card used, shown on the detail screen */
  cardLabel: string
}
