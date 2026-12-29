import { useState, type FormEvent } from 'react'
import { notify } from '../../../shared/feedback/toasts'
import { formatMoney } from '../../../shared/format/format'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { Modal } from '../../../shared/ui/Modal'
import { TextField } from '../../../shared/ui/TextField'
import { useCloseOpportunity } from '../api'
import type { Opportunity } from '../types'

export type Closing = { deal: Opportunity; won: boolean }

type CloseDialogProps = { closing: Closing | null; onDone: () => void }

const reasons = ['Precio', 'Eligió a la competencia', 'Proyecto postergado', 'Sin presupuesto']

export function CloseDialog({ closing, onDone }: CloseDialogProps) {
  return (
    <Modal
      open={closing !== null}
      title={closing?.won ? 'Cerrar como ganada' : 'Cerrar como perdida'}
      onClose={onDone}
    >
      {closing && <CloseForm {...closing} onDone={onDone} />}
    </Modal>
  )
}

function CloseForm({ deal, won, onDone }: Closing & { onDone: () => void }) {
  const [reason, setReason] = useState('')
  const close = useCloseOpportunity(deal.id)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    close.mutate(won ? { won } : { won, lostReason: reason.trim() }, {
      onSuccess: () => {
        notify.success(won ? `Ganaste ${formatMoney(deal.amount)}` : 'Oportunidad cerrada')
        onDone()
      },
    })
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <p>
        {deal.accountName}, {deal.title}, por <strong>{formatMoney(deal.amount)}</strong>. Después
        de cerrarla no se puede cambiar.
      </p>
      {!won && (
        <>
          <TextField
            label="Motivo"
            required
            maxLength={300}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {reasons.map((option) => (
              <button
                key={option}
                type="button"
                className="min-h-9 rounded-control bg-canvas px-3 text-sm ring-1 ring-line ring-inset hover:bg-accent-50"
                onClick={() => setReason(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
      {close.error && <Alert>{close.error.message}</Alert>}
      <Button type="submit" disabled={!won && !reason.trim()} loading={close.isPending}>
        {won ? 'Marcar ganada' : 'Marcar perdida'}
      </Button>
    </form>
  )
}
