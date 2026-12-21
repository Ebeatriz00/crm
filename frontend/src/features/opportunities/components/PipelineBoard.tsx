import { formatMoney } from '../../../shared/format/format'
import { openStages, stageLabels } from '../labels'
import type { Opportunity } from '../types'
import { OpportunityCard } from './OpportunityCard'

export function PipelineBoard({
  opportunities,
  showOwner,
}: {
  opportunities: Opportunity[]
  showOwner: boolean
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {openStages.map((stage) => {
        const items = opportunities.filter((o) => o.stage === stage)
        return (
          <section
            key={stage}
            aria-label={stageLabels[stage]}
            className="rounded-xl bg-slate-100 p-3"
          >
            <header className="mb-3 flex items-baseline justify-between">
              <h2 className="font-semibold">
                {stageLabels[stage]}{' '}
                <span className="text-sm font-normal text-slate-500">({items.length})</span>
              </h2>
              <span className="text-xs tabular-nums text-slate-600">
                {formatMoney(items.reduce((sum, o) => sum + o.amount, 0))}
              </span>
            </header>
            <ul className="flex flex-col gap-2">
              {items.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  showOwner={showOwner}
                />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
