import type { Stage } from './types'

export const openStages: Stage[] = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation']

export const stageLabels: Record<Stage, string> = {
  Prospecting: 'Prospección',
  Qualification: 'Calificación',
  Proposal: 'Propuesta',
  Negotiation: 'Negociación',
  Won: 'Ganada',
  Lost: 'Perdida',
}
