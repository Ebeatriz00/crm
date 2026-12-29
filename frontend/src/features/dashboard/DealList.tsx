import { Link } from 'react-router'
import { formatMoney } from '../../shared/format/format'
import { relativeDay, toDay } from '../../shared/format/days'
import { Card } from '../../shared/ui/Card'
import type { Opportunity } from '../opportunities/types'

type DealListProps = { title: string; empty: string; deals: Opportunity[]; today: number }

const MAX_DEALS = 5

export function DealList({ title, empty, deals, today }: DealListProps) {
  return (
    <Card>
      <h2 className="text-lg font-bold">{title}</h2>
      {deals.length === 0 && <p className="mt-3 text-sm text-muted">{empty}</p>}
      <ul className="mt-3 divide-y divide-line">
        {deals.slice(0, MAX_DEALS).map((deal) => (
          <li key={deal.id}>
            <Link
              to={`/pipeline?deal=${deal.id}`}
              className="-mx-2 flex items-center justify-between gap-4 rounded-control px-2 py-3 text-sm hover:bg-accent-50"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold">{deal.accountName}</span>
                <span className="block text-muted">
                  {relativeDay(toDay(deal.expectedClose), today)}
                </span>
              </span>
              <strong className="tabular-nums">{formatMoney(deal.amount)}</strong>
            </Link>
          </li>
        ))}
      </ul>
      {deals.length > MAX_DEALS && (
        <p className="mt-2 text-sm text-muted">Y {deals.length - MAX_DEALS} más en el pipeline.</p>
      )}
    </Card>
  )
}
