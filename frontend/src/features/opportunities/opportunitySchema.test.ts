import { expect, it } from 'vitest'
import { newOpportunitySchema } from './opportunitySchema'

const valid = {
  accountName: 'Comercial Andina Demo SAC',
  accountTaxId: '20600000123',
  title: 'Soporte anual',
  amount: 12000,
  expectedClose: '2027-02-28',
}

it('accepts a valid opportunity', () => {
  expect(newOpportunitySchema.safeParse(valid).success).toBe(true)
})

it.each([
  ['accountTaxId', '123'],
  ['amount', -1],
  ['amount', 1.005],
  ['expectedClose', '28/02/2027'],
])('rejects an invalid %s', (field, value) => {
  expect(
    newOpportunitySchema.safeParse({ ...valid, [field]: value }).error?.issues[0].path,
  ).toEqual([field])
})
