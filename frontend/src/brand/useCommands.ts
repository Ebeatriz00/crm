import { CircleDollarSign } from 'lucide-react'
import { useOpportunities } from '../features/opportunities/api'
import { stageLabels } from '../features/opportunities/labels'
import { formatMoney } from '../shared/format/format'
import type { Command } from '../shared/command/filterCommands'

export const useCommands = (): Command[] =>
  (useOpportunities().data ?? []).map((deal) => ({
    id: deal.id,
    label: `${deal.accountName}, ${deal.title}`,
    hint: `${stageLabels[deal.stage]}, ${formatMoney(deal.amount)}`,
    icon: CircleDollarSign,
    to: `/pipeline?deal=${deal.id}`,
  }))
