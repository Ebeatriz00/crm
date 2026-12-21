import { useCreateOpportunity, useUpdateOpportunity } from '../api'
import { detailsSchema, newOpportunitySchema } from '../opportunitySchema'
import type { NewOpportunity, Opportunity, OpportunityDetails } from '../types'
import { OpportunityForm } from './OpportunityForm'

const detailFields = [
  { name: 'title', label: 'Oportunidad' },
  { name: 'amount', label: 'Monto (S/)', type: 'number' },
  { name: 'expectedClose', label: 'Cierre estimado', type: 'date' },
] as const

export function NewOpportunityForm({ onDone }: { onDone: () => void }) {
  const create = useCreateOpportunity()
  return (
    <OpportunityForm<NewOpportunity>
      schema={newOpportunitySchema}
      fields={[
        { name: 'accountName', label: 'Empresa' },
        { name: 'accountTaxId', label: 'RUC', inputMode: 'numeric' },
        ...detailFields,
      ]}
      defaultValues={{ amount: 0 }}
      submitLabel="Crear oportunidad"
      pending={create.isPending}
      error={create.error}
      onSubmit={(values) => create.mutate(values, { onSuccess: onDone })}
    />
  )
}

export function EditOpportunityForm({
  opportunity,
  onDone,
}: {
  opportunity: Opportunity
  onDone: () => void
}) {
  const update = useUpdateOpportunity(opportunity.id)
  return (
    <OpportunityForm<OpportunityDetails>
      schema={detailsSchema}
      fields={[...detailFields]}
      defaultValues={opportunity}
      submitLabel="Guardar"
      pending={update.isPending}
      error={update.error}
      onSubmit={(values) => update.mutate(values, { onSuccess: onDone })}
    />
  )
}
