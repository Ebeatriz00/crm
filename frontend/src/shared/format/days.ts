const DAY_MS = 86_400_000
const short = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const long = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export const toDay = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / DAY_MS
export const fromDay = (day: number) => new Date(day * DAY_MS).toISOString().slice(0, 10)

export const today = () => {
  const now = new Date()
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS
}

export const formatDay = (day: number) => short.format(day * DAY_MS)
export const formatLongDay = (iso: string) => long.format(toDay(iso) * DAY_MS)

export const relativeDay = (day: number, reference: number) => {
  const difference = day - reference
  if (difference === 0) return 'Cierra hoy'
  const count = Math.abs(difference)
  const unit = count === 1 ? 'día' : 'días'
  return difference > 0 ? `Cierra en ${count} ${unit}` : `Venció hace ${count} ${unit}`
}
