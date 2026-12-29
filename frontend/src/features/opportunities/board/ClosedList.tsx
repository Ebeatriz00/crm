import { formatCompactMoney } from '../../../shared/format/format'
import { totalAmount } from '../forecast'
import type { Opportunity } from '../types'

type ClosedListProps = { title: string; deals: Opportunity[]; onOpen: (id: string) => void }

export function ClosedList({ title, deals, onOpen }: ClosedListProps) {
  return (
    <details>
      <summary className="text-sm font-bold">
        {title}: {deals.length}, {formatCompactMoney(totalAmount(deals))}
      </summary>
      <ul className="mt-2 flex flex-col gap-1">
        {deals.map((deal) => (
          <li key={deal.id}>
            <button
              type="button"
              className="w-full rounded px-2 py-1.5 text-left text-sm hover:bg-surface"
              onClick={() => onOpen(deal.id)}
            >
              {deal.accountName}
              <span className="block text-xs text-muted">{formatCompactMoney(deal.amount)}</span>
            </button>
          </li>
        ))}
      </ul>
    </details>
  )
}
