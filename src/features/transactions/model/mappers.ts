import rawData from '../../../data/transactions.json'
import type { Transaction } from './types'

export function getAllTransactions(): Transaction[] {
  return rawData.transactions as Transaction[]
}

export function getLatestTransactions(limit = 10): Transaction[] {
  return getAllTransactions().slice(0, limit)
}

export function getTransactionById(id: string): Transaction | undefined {
  return getAllTransactions().find((t) => t.id === id)
}
