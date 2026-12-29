import type { Opportunity, Stage } from './types'

export const stageProbability: Record<Stage, number> = {
  Prospecting: 10,
  Qualification: 25,
  Proposal: 50,
  Negotiation: 75,
  Won: 100,
  Lost: 0,
}

export const isOpen = ({ stage }: Pick<Opportunity, 'stage'>) => stage !== 'Won' && stage !== 'Lost'

export const totalAmount = (deals: Opportunity[]) =>
  deals.reduce((sum, deal) => sum + deal.amount, 0)

export const weightedForecast = (deals: Opportunity[]) =>
  deals.filter(isOpen).reduce((sum, deal) => sum + weighted(deal.amount, deal.stage), 0)

export const forecastChange = (deal: Opportunity, stage: Stage) =>
  weighted(deal.amount, stage) - weighted(deal.amount, deal.stage)

export const canWin = ({ stage }: Opportunity) => stage === 'Proposal' || stage === 'Negotiation'

export const placementError = (deal: Opportunity, stage: Stage) =>
  deal.amount <= 0 && stageProbability[stage] >= stageProbability.Proposal
    ? 'Ponle un monto a la oportunidad antes de pasarla a propuesta.'
    : null

const weighted = (amount: number, stage: Stage) => (amount * stageProbability[stage]) / 100
