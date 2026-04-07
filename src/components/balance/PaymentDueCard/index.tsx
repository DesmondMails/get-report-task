import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import styles from './PaymentDueCard.module.scss';

export function PaymentDueCard() {
  return (
    <div className={styles.card}>
      <div className={styles.text}>
        <span className={styles.title}>No Payment Due</span>
        <span className={styles.description}>You've paid your balance.</span>
      </div>
      <span className={styles.checkCircle} aria-hidden>
        <FontAwesomeIcon icon={faCheck} />
      </span>
    </div>
  );
}
