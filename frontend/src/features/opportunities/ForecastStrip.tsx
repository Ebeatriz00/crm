import { useAnimatedNumber } from '../../shared/motion/useAnimatedNumber'
import { formatCompactMoney, formatMoney } from '../../shared/format/format'
import { today } from '../../shared/format/days'
import { cn } from '../../shared/ui/cn'
import type { Placement } from './api'
import { isOverdue } from './filterDeals'
import { forecastChange, isOpen, totalAmount, weightedForecast } from './forecast'
import type { Opportunity } from './types'

type ForecastStripProps = {
  deals: Opportunity[]
  preview: Placement | null
  overdueOnly: boolean
  onToggleOverdue: () => void
}

export function ForecastStrip({
  deals,
  preview,
  overdueOnly,
  onToggleOverdue,
}: ForecastStripProps) {
  const change = preview ? forecastChange(preview.deal, preview.stage) : 0
  const forecast = useAnimatedNumber(weightedForecast(deals) + change)
  const open = deals.filter(isOpen)
  const now = today()
  const overdue = deals.filter((deal) => isOverdue(deal, now))

  return (
    <div className="mb-5 flex flex-wrap items-end gap-x-4 gap-y-4 sm:gap-x-10">
      <div>
        <p className="text-sm text-muted">Pronóstico ponderado</p>
        <p className="flex items-baseline gap-3 text-4xl font-extrabold tabular-nums sm:text-5xl">
          {formatMoney(forecast)}
          {change !== 0 && (
            <span
              className={cn('text-lg font-bold', change > 0 ? 'text-emerald-700' : 'text-coral')}
            >
              {change > 0 && '+'}
              {formatMoney(change)}
            </span>
          )}
        </p>
      </div>
      <p className="text-sm text-muted">
        <strong className="block text-xl text-ink tabular-nums">
          {formatMoney(totalAmount(open))}
        </strong>
        en {open.length} oportunidades abiertas
      </p>
      {(overdue.length > 0 || overdueOnly) && (
        <button
          type="button"
          aria-pressed={overdueOnly}
          onClick={onToggleOverdue}
          className={cn(
            'rounded-control border-2 border-coral px-4 py-2 text-left text-sm font-semibold transition-colors',
            overdueOnly ? 'bg-coral text-white' : 'bg-surface text-coral hover:bg-red-50',
          )}
        >
          <span className="block text-xl leading-tight font-bold tabular-nums">
            {overdue.length} {overdue.length === 1 ? 'vencida' : 'vencidas'}
          </span>
          {overdueOnly ? 'Ver todas' : `por ${formatCompactMoney(totalAmount(overdue))}`}
        </button>
      )}
    </div>
  )
}
