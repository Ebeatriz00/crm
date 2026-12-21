export type Stage = 'Prospecting' | 'Qualification' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost'

export type Opportunity = {
  id: string
  code: string
  title: string
  accountName: string
  accountTaxId: string
  ownerName: string
  amount: number
  expectedClose: string
  stage: Stage
  probability: number
  lostReason: string | null
  closedAt: string | null
}

export type OpportunityDetails = { title: string; amount: number; expectedClose: string }

export type NewOpportunity = OpportunityDetails & { accountName: string; accountTaxId: string }
