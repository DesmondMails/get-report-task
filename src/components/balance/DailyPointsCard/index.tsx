import styles from './DailyPointsCard.module.scss'
import { formatPoints } from '../../../features/points/lib/formatPoints'

interface Props {
  points: number
}

export function DailyPointsCard({ points }: Props) {
  return (
    <div className={styles.card}>
      <span className={styles.label}>Daily Points</span>
      <span className={styles.points}>{formatPoints(points)}</span>
    </div>
  )
}
