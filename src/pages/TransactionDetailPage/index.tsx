import { useParams, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons'

import styles from './TransactionDetailPage.module.scss'
import { getTransactionById } from '../../features/transactions/model/mappers'
import { formatAmount } from '../../features/transactions/lib/formatAmount'
import { formatDetailDateTime } from '../../features/transactions/lib/formatDate'

export function TransactionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const transaction = id ? getTransactionById(id) : undefined

  if (!transaction) {
    return (
      <div className={styles.frame}>
        <div className={styles.notFound}>
          <p>Transaction not found.</p>
          <button className={styles.backLink} onClick={() => navigate('/')}>
            Go back
          </button>
        </div>
      </div>
    )
  }

  const { type, amount, transactionName, date, pending, cardLabel } =
    transaction

  const status = pending ? 'Pending' : 'Approved'
  const formattedAmount = formatAmount(amount, type)
  const formattedDateTime = formatDetailDateTime(date)

  return (
    <div className={styles.frame}>
      <header className={styles.header}>
        <button
          className={styles.backButton}
          onClick={() => navigate(-1)}
          aria-label='Go back'
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
      </header>

      <div className={styles.hero}>
        <span className={styles.amount}>{formattedAmount}</span>
        <span className={styles.merchantName}>{transactionName}</span>
        <span className={styles.dateTime}>{formattedDateTime}</span>
      </div>

      <div className={styles.detailCard}>
        <div className={styles.statusBlock}>
          <span className={styles.statusLine}>Status: {status}</span>
          <span className={styles.cardLabel}>{cardLabel}</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalAmount}>{formattedAmount}</span>
        </div>
      </div>
    </div>
  )
}
