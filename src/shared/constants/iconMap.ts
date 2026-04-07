import { faApple, faAmazon } from '@fortawesome/free-brands-svg-icons';
import {
  faBuildingColumns,
  faBullseye,
  faMugHot,
  faTv,
  faHouse,
  faQuestion,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

const ICON_MAP: Record<string, IconDefinition> = {
  apple: faApple,
  amazon: faAmazon,
  bank: faBuildingColumns,
  target: faBullseye,
  coffee: faMugHot,
  tv: faTv,
  home: faHouse,
};

// Deterministic color selection based on transaction id.
const BADGE_COLORS = [
  '#1a1a2e',
  '#1b4332',
  '#7d0d1b',
  '#023e8a',
  '#2b2d42',
  '#533483',
  '#0f3460',
  '#16213e',
];

export function resolveIcon(key: string): IconDefinition {
  return ICON_MAP[key] ?? faQuestion;
}

export function resolveIconColor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return BADGE_COLORS[Math.abs(hash) % BADGE_COLORS.length];
}
