import styles from './BalanceSummaryCard.module.scss'

interface Props {
  balance: number
  available: number
}

export function BalanceSummaryCard({ balance, available }: Props) {
  return (
    <div className={styles.card}>
      <span className={styles.label}>Card Balance</span>
      <span className={styles.amount}>
        $
        {balance.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </span>
      <span className={styles.available}>
        $
        {available.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}{' '}
        Available
      </span>
    </div>
  )
}
