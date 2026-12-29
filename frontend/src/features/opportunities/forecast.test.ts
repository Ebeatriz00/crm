import { expect, it } from 'vitest'
import { forecastChange, placementError, weightedForecast } from './forecast'
import type { Opportunity, Stage } from './types'

const deal = (stage: Stage, amount = 1000) => ({ stage, amount }) as Opportunity

it('weighs open deals by stage and ignores closed ones', () => {
  expect(weightedForecast([deal('Prospecting'), deal('Negotiation'), deal('Won')])).toBe(850)
})

it('tells how much the forecast changes when a deal moves', () => {
  expect(forecastChange(deal('Qualification'), 'Proposal')).toBe(250)
  expect(forecastChange(deal('Negotiation'), 'Prospecting')).toBe(-650)
})

it('needs an amount to reach the proposal stage', () => {
  expect(placementError(deal('Prospecting', 0), 'Proposal')).not.toBeNull()
  expect(placementError(deal('Prospecting', 0), 'Qualification')).toBeNull()
})
