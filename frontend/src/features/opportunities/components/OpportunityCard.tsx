import { useState } from 'react'
import { formatMoney } from '../../../shared/format/format'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { Modal } from '../../../shared/ui/Modal'
import { TextArea } from '../../../shared/ui/TextArea'
import { useCloseOpportunity, useMoveOpportunity } from '../api'
import { openStages, stageLabels } from '../labels'
import type { Opportunity } from '../types'
import { EditOpportunityForm } from './forms'

type Dialog = 'edit' | 'lose' | null

const day = (value: string) => new Date(`${value}T00:00:00`).toLocaleDateString('es-PE')

export function OpportunityCard({
  opportunity,
  showOwner,
}: {
  opportunity: Opportunity
  showOwner: boolean
}) {
  const move = useMoveOpportunity(opportunity.id)
  const close = useCloseOpportunity(opportunity.id)
  const [dialog, setDialog] = useState<Dialog>(null)
  const [reason, setReason] = useState('')
  const index = openStages.indexOf(opportunity.stage)
  const previous = openStages[index - 1]
  const next = openStages[index + 1]
  const error = move.error ?? (dialog ? null : close.error)

  return (
    <li className="rounded-lg bg-white p-3 text-sm shadow-sm ring-1 ring-slate-200">
      <p className="text-xs text-slate-500">{opportunity.code}</p>
      <p className="font-medium">{opportunity.title}</p>
      <p className="text-slate-600">{opportunity.accountName}</p>
      <p className="mt-2 flex justify-between tabular-nums">
        <span className="font-semibold">{formatMoney(opportunity.amount)}</span>
        <span className="text-xs text-slate-500">Cierre {day(opportunity.expectedClose)}</span>
      </p>
      {showOwner && <p className="text-xs text-slate-500">{opportunity.ownerName}</p>}
      {error && <Alert>{error.message}</Alert>}
      <div className="mt-3 flex flex-wrap gap-1">
        {previous && (
          <Button
            variant="ghost"
            aria-label={`Mover a ${stageLabels[previous]}`}
            onClick={() => move.mutate(previous)}
          >
            ←
          </Button>
        )}
        {next && (
          <Button
            variant="ghost"
            aria-label={`Mover a ${stageLabels[next]}`}
            onClick={() => move.mutate(next)}
          >
            →
          </Button>
        )}
        <Button variant="ghost" onClick={() => setDialog('edit')}>
          Editar
        </Button>
        {index >= openStages.indexOf('Proposal') && (
          <Button
            variant="secondary"
            loading={close.isPending}
            onClick={() => close.mutate({ won: true })}
          >
            Ganar
          </Button>
        )}
        <Button variant="ghost" onClick={() => setDialog('lose')}>
          Perder
        </Button>
      </div>
      <Modal
        open={dialog === 'edit'}
        title={`Editar ${opportunity.code}`}
        onClose={() => setDialog(null)}
      >
        {dialog === 'edit' && (
          <EditOpportunityForm opportunity={opportunity} onDone={() => setDialog(null)} />
        )}
      </Modal>
      <Modal
        open={dialog === 'lose'}
        title={`Perder ${opportunity.code}`}
        onClose={() => setDialog(null)}
      >
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            close.mutate({ won: false, lostReason: reason }, { onSuccess: () => setDialog(null) })
          }}
        >
          <TextArea label="Motivo" value={reason} onChange={(e) => setReason(e.target.value)} />
          {close.error && <Alert>{close.error.message}</Alert>}
          <Button
            type="submit"
            className="self-end"
            disabled={!reason.trim()}
            loading={close.isPending}
          >
            Marcar como perdida
          </Button>
        </form>
      </Modal>
    </li>
  )
}
