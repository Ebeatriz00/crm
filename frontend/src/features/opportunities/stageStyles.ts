import type { Stage } from './types'

export const stageStyles: Record<Stage, string> = {
  Prospecting: 'bg-stage-1 text-ink',
  Qualification: 'bg-stage-2 text-white',
  Proposal: 'bg-stage-3 text-white',
  Negotiation: 'bg-stage-4 text-white',
  Won: 'bg-emerald-700 text-white',
  Lost: 'bg-slate-500 text-white',
}
