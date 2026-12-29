import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../../shared/ui/cn'
import { formatMoney } from '../../../shared/format/format'
import { formatDay, toDay } from '../../../shared/format/days'
import { stageLabels } from '../labels'
import { stageStyles } from '../stageStyles'
import type { Opportunity } from '../types'

type DealBubbleProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  deal: Opportunity
  x: number
  y: number
  radius: number
  overdue: boolean
  dragging: boolean
}

const MIN_INITIALS_RADIUS = 17

const initials = (name: string) =>
  name
    .split(' ')
    .filter((word) => /^\p{Lu}/u.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

export function DealBubble({ deal, x, y, radius, overdue, dragging, ...props }: DealBubbleProps) {
  return (
    <button
      type="button"
      aria-label={`${deal.accountName}, ${deal.title}, ${formatMoney(deal.amount)}, ${stageLabels[deal.stage]}, cierre ${formatDay(toDay(deal.expectedClose))}`}
      className={cn(
        'absolute grid touch-none place-items-center rounded-full text-xs font-bold ring-2 select-none hover:z-10 hover:ring-4',
        stageStyles[deal.stage],
        overdue ? 'ring-coral' : 'ring-surface',
        dragging
          ? 'z-20 cursor-grabbing opacity-90 shadow-2xl'
          : 'cursor-grab transition-[left,top] duration-300 ease-out',
      )}
      style={{ left: x - radius, top: y - radius, width: radius * 2, height: radius * 2 }}
      {...props}
    >
      {radius >= MIN_INITIALS_RADIUS && initials(deal.accountName)}
    </button>
  )
}
