import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useOpportunities } from '../features/opportunities/api'
import { NewOpportunityForm } from '../features/opportunities/components/forms'
import { Pipeline } from '../features/opportunities/Pipeline'
import { Button } from '../shared/ui/Button'
import { Modal } from '../shared/ui/Modal'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function PipelinePage() {
  const [creating, setCreating] = useState(false)
  const opportunities = useOpportunities()
  const close = () => setCreating(false)

  return (
    <>
      <PageHeader
        title="Pipeline"
        description="Arrastra una oportunidad, o ábrela, para cambiar su etapa o su cierre."
        actions={
          <Button onClick={() => setCreating(true)}>
            <Plus className="size-4" aria-hidden />
            Nueva oportunidad
          </Button>
        }
      />
      <QueryState query={opportunities}>{(deals) => <Pipeline deals={deals} />}</QueryState>
      <Modal open={creating} placement="side" title="Nueva oportunidad" onClose={close}>
        <NewOpportunityForm onDone={close} />
      </Modal>
    </>
  )
}
