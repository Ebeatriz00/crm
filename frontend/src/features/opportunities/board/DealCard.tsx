import type { DragEvent } from 'react'
import { formatMoney } from '../../../shared/format/format'
import { relativeDay, toDay, today } from '../../../shared/format/days'
import { cn } from '../../../shared/ui/cn'
import type { Opportunity } from '../types'

type DealCardProps = {
  deal: Opportunity
  showOwner: boolean
  onOpen: () => void
  onDragStart: () => void
  onDragEnd: () => void
}

export function DealCard({ deal, showOwner, onOpen, onDragStart, onDragEnd }: DealCardProps) {
  const now = today()
  const close = toDay(deal.expectedClose)

  const startDrag = (event: DragEvent) => {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', deal.id)
    onDragStart()
  }

  return (
    <li>
      <button
        type="button"
        draggable
        onDragStart={startDrag}
        onDragEnd={onDragEnd}
        onClick={onOpen}
        className="w-full cursor-grab rounded-control border border-line bg-surface p-3.5 text-left transition-shadow hover:shadow-md active:cursor-grabbing"
      >
        <span className="block text-lg font-bold tabular-nums">{formatMoney(deal.amount)}</span>
        <span className="mt-0.5 block text-sm font-semibold">{deal.accountName}</span>
        <span className="block text-sm text-muted">{deal.title}</span>
        <span className="mt-2.5 flex flex-wrap justify-between gap-x-3 text-xs">
          <span className={cn(close < now ? 'font-bold text-coral' : 'text-muted')}>
            {relativeDay(close, now)}
          </span>
          {showOwner && <span className="text-muted">{deal.ownerName}</span>}
        </span>
      </button>
    </li>
  )
}
