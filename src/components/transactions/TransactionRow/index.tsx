import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';

import styles from './TransactionRow.module.scss';
import { IconBadge } from '../../ui/IconBadge';
import { formatTransactionDate } from '../../../features/transactions/lib/formatDate';
import { formatAmount } from '../../../features/transactions/lib/formatAmount';
import { resolveIcon, resolveIconColor } from '../../../shared/constants/iconMap';
import { cn } from '../../../shared/lib/cn';
import type { Transaction } from '../../../features/transactions/model/types';

interface Props {
  transaction: Transaction;
}

export function TransactionRow({ transaction }: Props) {
  const navigate = useNavigate();

  const {
    id,
    type,
    amount,
    transactionName,
    transactionDescription,
    date,
    pending,
    authorizedUser,
    icon,
  } = transaction;

  const formattedDate = formatTransactionDate(date);

  // "Pending – Card Number Used" or just the raw description
  const description = pending
    ? `Pending – ${transactionDescription}`
    : transactionDescription;

  // "Diana – Monday" or just "Monday"
  const dateLine = authorizedUser
    ? `${authorizedUser} – ${formattedDate}`
    : formattedDate;

  return (
    <button
      className={styles.row}
      onClick={() => navigate(`/transaction/${id}`)}
      aria-label={`${transactionName}, ${formatAmount(amount, type)}`}
    >
      <IconBadge icon={resolveIcon(icon)} color={resolveIconColor(id)} />

      <div className={styles.meta}>
        <span className={styles.name}>{transactionName}</span>
        <span className={styles.description}>{description}</span>
        <span className={styles.date}>{dateLine}</span>
      </div>

      <div className={styles.trailing}>
        <span className={cn(styles.amount, type === 'Payment' && styles.amountPositive)}>
          {formatAmount(amount, type)}
        </span>
        <FontAwesomeIcon icon={faChevronRight} className={styles.chevron} />
      </div>
    </button>
  );
}
