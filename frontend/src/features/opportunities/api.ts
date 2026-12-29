import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { http } from '../../shared/api/http'
import { notify } from '../../shared/feedback/toasts'
import type { NewOpportunity, Opportunity, OpportunityDetails, Stage } from './types'

const key = ['opportunities']

export const useOpportunities = () =>
  useQuery({
    queryKey: key,
    queryFn: () => http<Opportunity[]>('/api/opportunities?includeClosed=true'),
  })

const send = (path: string, method: 'POST' | 'PUT', body: unknown) =>
  http<Opportunity>(path, { method, body })

const useRefresh = () => {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: key }),
      queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
    ])
}

export const useCreateOpportunity = () =>
  useMutation({
    mutationFn: (input: NewOpportunity) => send('/api/opportunities', 'POST', input),
    meta: { success: 'Oportunidad creada' },
    onSuccess: useRefresh(),
  })

export const useUpdateOpportunity = (id: string) =>
  useMutation({
    mutationFn: (input: OpportunityDetails) => send(`/api/opportunities/${id}`, 'PUT', input),
    meta: { success: 'Cambios guardados' },
    onSuccess: useRefresh(),
  })

export const useCloseOpportunity = (id: string) =>
  useMutation({
    mutationFn: (input: { won: boolean; lostReason?: string }) =>
      send(`/api/opportunities/${id}/close`, 'POST', input),
    onSuccess: useRefresh(),
  })

export type Placement = { deal: Opportunity; stage: Stage; expectedClose: string }

async function savePlacement({ deal, stage, expectedClose }: Placement) {
  if (expectedClose !== deal.expectedClose)
    await send(`/api/opportunities/${deal.id}`, 'PUT', {
      title: deal.title,
      amount: deal.amount,
      expectedClose,
    })
  if (stage !== deal.stage) await send(`/api/opportunities/${deal.id}/stage`, 'POST', { stage })
}

export const usePlaceOpportunity = () => {
  const queryClient = useQueryClient()
  const refresh = useRefresh()

  return useMutation({
    mutationFn: savePlacement,
    scope: { id: 'place-opportunity' },
    onMutate: async ({ deal, stage, expectedClose }) => {
      await queryClient.cancelQueries({ queryKey: key })
      queryClient.setQueryData<Opportunity[]>(key, (deals) =>
        deals?.map((item) => (item.id === deal.id ? { ...item, stage, expectedClose } : item)),
      )
    },
    onError: (error) => notify.error(error.message),
    onSettled: refresh,
  })
}
