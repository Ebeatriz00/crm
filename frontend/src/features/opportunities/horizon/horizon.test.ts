import { expect, it } from 'vitest'
import { toDay, fromDay } from '../../../shared/format/days'
import { laneAt, monthStarts, radiusFor, timeScale } from './scale'
import { swarm } from './swarm'

const today = toDay('2026-12-28')

it('turns a day into a position and back into the same day', () => {
  const scale = timeScale([today - 40, today + 100], today, 1000)

  for (const day of [today - 40, today, today + 37, today + 100])
    expect(scale.toDay(scale.toX(day))).toBe(day)
})

it('keeps dates dropped outside the chart within its range', () => {
  const scale = timeScale([], today, 1000)

  expect(scale.toDay(-500)).toBe(scale.start)
  expect(scale.toDay(5000)).toBe(scale.end)
})

it('marks the first day of each month across a year change', () => {
  expect(monthStarts({ start: today, end: today + 70 }).map(fromDay)).toEqual([
    '2027-01-01',
    '2027-02-01',
    '2027-03-01',
  ])
})

it('grows bubbles with the amount and maps rows to lanes', () => {
  expect(radiusFor(90, 100)).toBeGreaterThan(radiusFor(10, 100))
  expect(radiusFor(0, 0)).toBeGreaterThan(0)
  expect([laneAt(-10, 4), laneAt(140, 4), laneAt(9999, 4)]).toEqual([0, 1, 3])
})

it('separates bubbles that share a date and keeps them inside the lane', () => {
  const items = ['a', 'b', 'c'].map((id) => ({ id, x: 100, radius: 15 }))
  const rows = [...swarm(items, 132).values()].sort((a, b) => a - b)

  expect(rows[1] - rows[0]).toBeGreaterThanOrEqual(30)
  expect(rows[2] - rows[1]).toBeGreaterThanOrEqual(30)
  expect(rows[0]).toBeGreaterThanOrEqual(15)
  expect(rows[2]).toBeLessThanOrEqual(117)
})
