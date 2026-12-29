import { fromDay, toDay } from '../../../shared/format/days'

export const LANE_HEIGHT = 132
const MIN_RADIUS = 13
const MAX_RADIUS = 32
const PAST_DAYS = 14
const FUTURE_DAYS = 60
const EDGE_DAYS = 6

export type TimeScale = {
  start: number
  end: number
  toX: (day: number) => number
  toDay: (x: number) => number
}

export function timeScale(days: number[], today: number, width: number): TimeScale {
  const start = Math.min(today - PAST_DAYS, ...days) - EDGE_DAYS
  const end = Math.max(today + FUTURE_DAYS, ...days) + EDGE_DAYS
  const perDay = width / (end - start)
  return {
    start,
    end,
    toX: (day) => (day - start) * perDay,
    toDay: (x) => Math.min(end, Math.max(start, Math.round(start + x / perDay))),
  }
}

export const monthStarts = ({ start, end }: Pick<TimeScale, 'start' | 'end'>) => {
  const [year, month] = fromDay(start).split('-').map(Number)
  const count = Math.ceil((end - start) / 28) + 1
  return Array.from({ length: count }, (_, index) =>
    toDay(new Date(Date.UTC(year, month + index, 1)).toISOString().slice(0, 10)),
  ).filter((day) => day < end)
}

export const radiusFor = (amount: number, largest: number) =>
  MIN_RADIUS + (MAX_RADIUS - MIN_RADIUS) * Math.sqrt(largest > 0 ? amount / largest : 0)

export const laneAt = (y: number, lanes: number) =>
  Math.min(lanes - 1, Math.max(0, Math.floor(y / LANE_HEIGHT)))
