import { useState } from 'react'
import { useOpportunities } from '../features/opportunities/api'
import { NewOpportunityForm } from '../features/opportunities/components/forms'
import { PipelineBoard } from '../features/opportunities/components/PipelineBoard'
import { useSession } from '../shared/auth/session'
import { Button } from '../shared/ui/Button'
import { Modal } from '../shared/ui/Modal'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { TextField } from '../shared/ui/TextField'

export function PipelinePage() {
  const [search, setSearch] = useState('')
  const [creating, setCreating] = useState(false)
  const opportunities = useOpportunities(search)
  const showOwner = useSession()?.user.role !== 'User'

  return (
    <>
      <PageHeader
        title="Pipeline"
        description="Oportunidades abiertas por etapa."
        actions={<Button onClick={() => setCreating(true)}>Nueva oportunidad</Button>}
      />
      <TextField
        label="Buscar"
        type="search"
        placeholder="Oportunidad, empresa o RUC"
        className="mb-4 max-w-sm"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <QueryState query={opportunities}>
        {(data) => <PipelineBoard opportunities={data} showOwner={showOwner} />}
      </QueryState>
      <Modal open={creating} title="Nueva oportunidad" onClose={() => setCreating(false)}>
        {creating && <NewOpportunityForm onDone={() => setCreating(false)} />}
      </Modal>
    </>
  )
}
