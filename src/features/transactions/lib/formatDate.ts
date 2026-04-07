const MS_PER_DAY = 1000 * 60 * 60 * 24

/**
 * Returns the weekday name for transactions within the last 7 days,
 * or a short localized date (e.g. "10/1/22") for older entries.
 */
export function formatTransactionDate(isoDate: string): string {
  const date = new Date(isoDate)
  const diffDays = (Date.now() - date.getTime()) / MS_PER_DAY

  if (diffDays < 7) {
    return date.toLocaleDateString('en-US', { weekday: 'long' })
  }

  return date.toLocaleDateString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: '2-digit',
  })
}

/**
 * Full date + time for the detail screen (e.g. "4/6/26, 14:30").
 */
export function formatDetailDateTime(isoDate: string): string {
  const date = new Date(isoDate)

  const datePart = date.toLocaleDateString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: '2-digit',
  })

  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')

  return `${datePart}, ${hours}:${minutes}`
}
