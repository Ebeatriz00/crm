import { formatCompactMoney } from '../../../shared/format/format'
import { stageProbability, totalAmount } from '../forecast'
import { openStages, stageLabels } from '../labels'
import { stageStyles } from '../stageStyles'
import type { Opportunity } from '../types'
import { LANE_HEIGHT } from './scale'

export function LaneLabels({ deals }: { deals: Opportunity[] }) {
  return (
    <ul className="w-36 shrink-0 border-r border-line">
      {openStages.map((stage) => {
        const inStage = deals.filter((deal) => deal.stage === stage)
        return (
          <li
            key={stage}
            className="flex flex-col justify-center gap-0.5 border-line px-4 not-first:border-t"
            style={{ height: LANE_HEIGHT }}
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              <span aria-hidden className={`size-3 rounded-full ${stageStyles[stage]}`} />
              {stageLabels[stage]}
            </span>
            <span className="text-lg font-bold tabular-nums">
              {formatCompactMoney(totalAmount(inStage))}
            </span>
            <span className="text-xs text-muted">
              {inStage.length} al {stageProbability[stage]} %
            </span>
          </li>
        )
      })}
    </ul>
  )
}
