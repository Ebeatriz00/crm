import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { http } from '../../shared/api/http'
import type { NewOpportunity, Opportunity, OpportunityDetails, Stage } from './types'

export const useOpportunities = (search: string) =>
  useQuery({
    queryKey: ['opportunities', search],
    queryFn: () => http<Opportunity[]>(`/api/opportunities?${new URLSearchParams({ search })}`),
    placeholderData: keepPreviousData,
  })

const useOpportunityMutation = <T>(mutationFn: (input: T) => Promise<unknown>) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opportunities'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}

const send = (path: string, method: 'POST' | 'PUT', body: unknown) =>
  http<Opportunity>(path, { method, body })

export const useCreateOpportunity = () =>
  useOpportunityMutation((input: NewOpportunity) => send('/api/opportunities', 'POST', input))

export const useUpdateOpportunity = (id: string) =>
  useOpportunityMutation((input: OpportunityDetails) =>
    send(`/api/opportunities/${id}`, 'PUT', input),
  )

export const useMoveOpportunity = (id: string) =>
  useOpportunityMutation((stage: Stage) =>
    send(`/api/opportunities/${id}/stage`, 'POST', { stage }),
  )

export const useCloseOpportunity = (id: string) =>
  useOpportunityMutation((input: { won: boolean; lostReason?: string }) =>
    send(`/api/opportunities/${id}/close`, 'POST', input),
  )
