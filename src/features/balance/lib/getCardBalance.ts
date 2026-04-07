const CARD_LIMIT = 1500

/**
 * Returns a deterministic balance seeded by the current date so the value
 * stays stable throughout the day but changes each day.
 */
function dailySeededRandom(): number {
  const today = new Date()
  const seed =
    today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()

  // Simple but effective sin-based LCG stand-in
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

export interface CardBalance {
  balance: number
  available: number
  limit: number
}

export function getCardBalance(): CardBalance {
  const balance = Math.round(dailySeededRandom() * CARD_LIMIT * 100) / 100
  return {
    balance,
    available: Math.round((CARD_LIMIT - balance) * 100) / 100,
    limit: CARD_LIMIT,
  }
}
