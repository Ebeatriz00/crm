import { useState } from 'react'
import { formatCompactMoney } from '../../../shared/format/format'
import type { Placement } from '../api'
import { canWin, isOpen, totalAmount } from '../forecast'
import { openStages, stageLabels } from '../labels'
import { stageStyles } from '../stageStyles'
import type { Opportunity, Stage } from '../types'
import { ClosedList } from './ClosedList'
import { DealCard } from './DealCard'
import { DropColumn } from './DropColumn'

type BoardProps = {
  deals: Opportunity[]
  showOwner: boolean
  onPlace: (placement: Placement) => void
  onOpen: (id: string) => void
  onClose: (deal: Opportunity, won: boolean) => void
  onPreview: (placement: Placement | null) => void
}

export function Board({ deals, showOwner, onPlace, onOpen, onClose, onPreview }: BoardProps) {
  const [dragged, setDragged] = useState<Opportunity | null>(null)
  const inStage = (stage: Stage) => deals.filter((deal) => deal.stage === stage)
  const placement = (deal: Opportunity, stage: Stage) => ({
    deal,
    stage,
    expectedClose: deal.expectedClose,
  })

  const finish = () => {
    setDragged(null)
    onPreview(null)
  }

  return (
    <div className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-[repeat(4,minmax(0,1fr))_13rem] lg:px-0">
      {openStages.map((stage) => (
        <DropColumn
          key={stage}
          label={stageLabels[stage]}
          accepts={dragged !== null}
          onEnter={() => dragged && onPreview(placement(dragged, stage))}
          onDrop={() => {
            if (dragged) onPlace(placement(dragged, stage))
            finish()
          }}
          header={
            <header className="mb-3 flex items-center gap-2 px-1">
              <span aria-hidden className={`size-3 rounded-full ${stageStyles[stage]}`} />
              <h2 className="flex-1 font-bold">{stageLabels[stage]}</h2>
              <span className="text-sm font-semibold tabular-nums">
                {formatCompactMoney(totalAmount(inStage(stage)))}
              </span>
            </header>
          }
        >
          <ul className="flex flex-1 flex-col gap-2.5">
            {inStage(stage).map((deal) => (
              <DealCard
                key={deal.id}
                deal={deal}
                showOwner={showOwner}
                onOpen={() => onOpen(deal.id)}
                onDragStart={() => setDragged(deal)}
                onDragEnd={finish}
              />
            ))}
          </ul>
        </DropColumn>
      ))}
      <div className="flex w-[80vw] shrink-0 snap-start flex-col gap-4 sm:w-72 lg:w-auto">
        {(['Won', 'Lost'] as const).map((stage) => (
          <DropColumn
            key={stage}
            label={stageLabels[stage]}
            className="min-h-44 w-full sm:w-full"
            accepts={dragged !== null && isOpen(dragged) && (stage === 'Lost' || canWin(dragged))}
            onEnter={() => onPreview(null)}
            onDrop={() => {
              if (dragged) onClose(dragged, stage === 'Won')
              finish()
            }}
            header={
              <p className="mb-3 text-sm text-muted">
                {stage === 'Won'
                  ? 'Suelta aquí una propuesta o negociación ganada.'
                  : 'Suelta aquí una oportunidad perdida.'}
              </p>
            }
          >
            <ClosedList
              title={stage === 'Won' ? 'Ganadas' : 'Perdidas'}
              deals={inStage(stage)}
              onOpen={onOpen}
            />
          </DropColumn>
        ))}
      </div>
    </div>
  )
}
