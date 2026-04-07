/**
 * Returns the first day of the current calendar season for a given date.
 *
 * Seasons:
 *   Spring  → March 1
 *   Summer  → June 1
 *   Fall    → September 1
 *   Winter  → December 1 (may be the previous calendar year for Jan/Feb dates)
 */
export function getSeasonStart(date: Date): Date {
  const year = date.getFullYear()
  const month = date.getMonth() // 0-indexed

  if (month >= 2 && month <= 4) return new Date(year, 2, 1) // Spring: Mar 1
  if (month >= 5 && month <= 7) return new Date(year, 5, 1) // Summer: Jun 1
  if (month >= 8 && month <= 10) return new Date(year, 8, 1) // Fall:   Sep 1
  if (month === 11) return new Date(year, 11, 1) // Winter: Dec 1
  return new Date(year - 1, 11, 1) // Jan/Feb → prev Dec 1
}

/** Returns the 1-indexed day number within the current season. */
export function getDayOfSeason(date: Date): number {
  const seasonStart = getSeasonStart(date)
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.floor((date.getTime() - seasonStart.getTime()) / msPerDay) + 1
}

/**
 * Calculates the points value for a specific day of the season.
 *
 * Day 1 → 2
 * Day 2 → 3
 * Day N (N ≥ 3) → floor(day[N-1] * 1.6)
 */
export function calculatePointsForDay(dayOfSeason: number): number {
  if (dayOfSeason <= 0) return 0
  if (dayOfSeason === 1) return 2
  if (dayOfSeason === 2) return 3

  let points = 3
  for (let d = 3; d <= dayOfSeason; d++) {
    points = Math.floor(points * 1.6)
  }
  return points
}

/** Entry point: returns today's daily points value. */
export function calculateDailyPoints(date: Date = new Date()): number {
  return calculatePointsForDay(getDayOfSeason(date))
}
