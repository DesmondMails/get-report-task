import styles from './LatestTransactionsSection.module.scss'
import { TransactionRow } from '../TransactionRow'
import type { Transaction } from '../../../features/transactions/model/types'

interface Props {
  transactions: Transaction[]
}

export function LatestTransactionsSection({ transactions }: Props) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Latest Transactions</h2>
      <div className={styles.list} role='list'>
        {transactions.map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </section>
  )
}
