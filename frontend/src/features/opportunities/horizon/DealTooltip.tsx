import { formatMoney } from '../../../shared/format/format'
import { relativeDay, toDay } from '../../../shared/format/days'
import type { Opportunity } from '../types'

type DealTooltipProps = { deal: Opportunity; x: number; y: number; today: number; width: number }

const TOOLTIP_WIDTH = 240

export function DealTooltip({ deal, x, y, today, width }: DealTooltipProps) {
  const left = Math.min(Math.max(0, x - TOOLTIP_WIDTH / 2), width - TOOLTIP_WIDTH)
  const below = y < 110

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute z-30 rounded-control bg-ink p-3 text-xs text-white shadow-xl"
      style={{
        left,
        top: y,
        width: TOOLTIP_WIDTH,
        transform: below ? undefined : 'translateY(-100%)',
      }}
    >
      <p className="text-sm font-bold">{deal.accountName}</p>
      <p className="mt-0.5">{deal.title}</p>
      <p className="mt-2 flex justify-between gap-3 tabular-nums">
        <strong className="text-sm">{formatMoney(deal.amount)}</strong>
        {relativeDay(toDay(deal.expectedClose), today)}
      </p>
      <p className="mt-1 text-white/80">{deal.ownerName}</p>
    </div>
  )
}
