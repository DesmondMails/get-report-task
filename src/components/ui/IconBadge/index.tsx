import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import styles from './IconBadge.module.scss';

interface Props {
  icon: IconDefinition;
  color: string;
  size?: number;
}

export function IconBadge({ icon, color, size = 40 }: Props) {
  return (
    <div
      className={styles.badge}
      style={{ backgroundColor: color, width: size, height: size, borderRadius: size * 0.25 }}
    >
      <FontAwesomeIcon icon={icon} className={styles.icon} />
    </div>
  );
}
