/**
 * Formats a points value for display.
 * Values ≥ 1000 are rounded and shown with a "K" suffix (e.g. 28745 → "29K").
 */
export function formatPoints(points: number): string {
  if (points >= 1000) {
    return `${Math.round(points / 1000)}K`
  }
  return Math.round(points).toString()
}
