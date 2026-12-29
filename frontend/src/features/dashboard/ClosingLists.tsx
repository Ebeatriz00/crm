import { toDay, today as currentDay } from '../../shared/format/days'
import { isOverdue } from '../opportunities/filterDeals'
import { isOpen } from '../opportunities/forecast'
import type { Opportunity } from '../opportunities/types'
import { DealList } from './DealList'

const SOON_DAYS = 30

export function ClosingLists({ deals }: { deals: Opportunity[] }) {
  const today = currentDay()
  const overdue = deals.filter((deal) => isOverdue(deal, today))
  const soon = deals.filter((deal) => {
    const close = toDay(deal.expectedClose)
    return isOpen(deal) && close >= today && close <= today + SOON_DAYS
  })

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <DealList
        title="Necesitan una nueva fecha"
        empty="Ninguna oportunidad abierta está vencida."
        deals={overdue}
        today={today}
      />
      <DealList
        title="Cierran en los próximos 30 días"
        empty="No hay cierres previstos este mes."
        deals={soon}
        today={today}
      />
    </div>
  )
}
