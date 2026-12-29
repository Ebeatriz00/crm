import { toDay } from '../../shared/format/days'
import { isOpen } from './forecast'
import type { Opportunity } from './types'

export type DealFilters = { search: string; owner: string; overdueOnly: boolean }

export const isOverdue = (deal: Opportunity, today: number) =>
  isOpen(deal) && toDay(deal.expectedClose) < today

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export const filterDeals = (
  deals: Opportunity[],
  { search, owner, overdueOnly }: DealFilters,
  today: number,
) =>
  deals.filter(
    (deal) =>
      (!owner || deal.ownerName === owner) &&
      (!overdueOnly || isOverdue(deal, today)) &&
      plain(`${deal.title} ${deal.accountName} ${deal.accountTaxId} ${deal.code}`).includes(
        plain(search.trim()),
      ),
  )
