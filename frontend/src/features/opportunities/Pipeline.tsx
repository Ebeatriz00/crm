import { SearchX } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { notify } from '../../shared/feedback/toasts'
import { formatDay, toDay, today } from '../../shared/format/days'
import { useMediaQuery } from '../../shared/motion/useMediaQuery'
import { EmptyState } from '../../shared/ui/EmptyState'
import { usePlaceOpportunity, type Placement } from './api'
import { Board } from './board/Board'
import { CloseDialog, type Closing } from './detail/CloseDialog'
import { DealDrawer } from './detail/DealDrawer'
import { filterDeals, type DealFilters } from './filterDeals'
import { isOpen, placementError } from './forecast'
import { ForecastStrip } from './ForecastStrip'
import { Horizon } from './horizon/Horizon'
import { stageLabels } from './labels'
import { PipelineFilters, type PipelineView } from './PipelineFilters'
import type { Opportunity } from './types'

const noFilters: DealFilters = { search: '', owner: '', overdueOnly: false }

export function Pipeline({ deals }: { deals: Opportunity[] }) {
  const [params, setParams] = useSearchParams()
  const wide = useMediaQuery('(min-width: 1024px)')
  const [chosenView, setView] = useState<PipelineView | null>(null)
  const [filters, setFilters] = useState(noFilters)
  const [preview, setPreview] = useState<Placement | null>(null)
  const [closing, setClosing] = useState<Closing | null>(null)
  const place = usePlaceOpportunity()

  const view = chosenView ?? (wide ? 'horizon' : 'board')
  const owners = [...new Set(deals.map((deal) => deal.ownerName))].sort()
  const byPerson = filterDeals(deals, { ...filters, overdueOnly: false }, today())
  const visible = filterDeals(deals, filters, today())

  const open = (id: string) => setParams({ deal: id })
  const dismiss = () => setParams({})

  const placeDeal = (placement: Placement) => {
    const { deal, stage, expectedClose } = placement
    if (stage === deal.stage && expectedClose === deal.expectedClose) return
    const problem = placementError(deal, stage)
    if (problem) return notify.error(problem)
    place.mutate(placement, {
      onSuccess: () =>
        notify.success(
          `${deal.accountName}: ${stageLabels[stage]}, cierre ${formatDay(toDay(expectedClose))}`,
        ),
    })
  }

  const startClosing = (deal: Opportunity, won: boolean) => {
    dismiss()
    setClosing({ deal, won })
  }

  return (
    <>
      <ForecastStrip
        deals={byPerson}
        preview={preview}
        overdueOnly={filters.overdueOnly}
        onToggleOverdue={() => setFilters({ ...filters, overdueOnly: !filters.overdueOnly })}
      />
      <PipelineFilters
        view={view}
        filters={filters}
        owners={owners}
        onViewChange={setView}
        onChange={setFilters}
      />
      {visible.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No hay oportunidades con estos filtros"
          description="Prueba con otra empresa, RUC o vendedor."
        />
      ) : view === 'horizon' ? (
        <Horizon
          deals={visible.filter(isOpen)}
          onPlace={placeDeal}
          onOpen={open}
          onPreview={setPreview}
        />
      ) : (
        <Board
          deals={visible}
          showOwner={owners.length > 1}
          onPlace={placeDeal}
          onOpen={open}
          onClose={startClosing}
          onPreview={setPreview}
        />
      )}
      <DealDrawer
        deal={deals.find((deal) => deal.id === params.get('deal'))}
        onDismiss={dismiss}
        onPlace={placeDeal}
        onClose={startClosing}
      />
      <CloseDialog closing={closing} onDone={() => setClosing(null)} />
    </>
  )
}
