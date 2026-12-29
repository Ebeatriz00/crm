import { expect, it } from 'vitest'
import { toDay } from '../../shared/format/days'
import { filterDeals } from './filterDeals'
import type { Opportunity } from './types'

const today = toDay('2026-12-28')
const deal = (id: string, changes: Partial<Opportunity>) =>
  ({
    id,
    title: 'Soporte anual',
    accountName: 'Logística del Pacífico',
    accountTaxId: '20600000201',
    code: 'OPP-00001',
    ownerName: 'Lucía Ramos',
    stage: 'Proposal',
    expectedClose: '2027-01-10',
    ...changes,
  }) as Opportunity

const deals = [
  deal('open', {}),
  deal('late', { expectedClose: '2026-12-27', ownerName: 'Diego Flores' }),
  deal('today', { expectedClose: '2026-12-28' }),
  deal('won', { expectedClose: '2026-12-01', stage: 'Won' }),
]
const all = { search: '', owner: '', overdueOnly: false }
const ids = (filters: Partial<typeof all>) =>
  filterDeals(deals, { ...all, ...filters }, today).map(({ id }) => id)

it('searches without accents or case', () => {
  expect(ids({ search: 'logistica' })).toHaveLength(4)
  expect(ids({ search: 'clínica' })).toHaveLength(0)
})

it('keeps only open deals whose date has passed', () => {
  expect(ids({ overdueOnly: true })).toEqual(['late'])
})

it('filters by owner', () => {
  expect(ids({ owner: 'Diego Flores' })).toEqual(['late'])
})
