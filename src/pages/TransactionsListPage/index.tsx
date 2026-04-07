import styles from './TransactionsListPage.module.scss';
import { BalanceSummaryCard } from '../../components/balance/BalanceSummaryCard';
import { PaymentDueCard } from '../../components/balance/PaymentDueCard';
import { DailyPointsCard } from '../../components/balance/DailyPointsCard';
import { LatestTransactionsSection } from '../../components/transactions/LatestTransactionsSection';
import { getLatestTransactions } from '../../features/transactions/model/mappers';
import { getCardBalance } from '../../features/balance/lib/getCardBalance';
import { calculateDailyPoints } from '../../features/points/lib/calculateDailyPoints';

// Computed once at module level — values are deterministic so no re-computation needed.
const transactions = getLatestTransactions(10);
const { balance, available } = getCardBalance();
const dailyPoints = calculateDailyPoints();

export function TransactionsListPage() {
  return (
    <div className={styles.frame}>
      <main>
        <div className={styles.summaryGrid}>
          <BalanceSummaryCard balance={balance} available={available} />
          <PaymentDueCard />
          <DailyPointsCard points={dailyPoints} />
        </div>

        <LatestTransactionsSection transactions={transactions} />
      </main>
    </div>
  );
}
