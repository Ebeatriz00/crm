import { formatDate, formatMoney } from '../../../shared/format/format'
import { formatLongDay, relativeDay, toDay, today } from '../../../shared/format/days'
import { Badge } from '../../../shared/ui/Badge'
import { Button } from '../../../shared/ui/Button'
import { Modal } from '../../../shared/ui/Modal'
import type { Placement } from '../api'
import { EditOpportunityForm } from '../components/forms'
import { canWin, isOpen } from '../forecast'
import { stageLabels } from '../labels'
import type { Opportunity } from '../types'
import { StageTrack } from './StageTrack'

type DealDrawerProps = {
  deal: Opportunity | undefined
  onDismiss: () => void
  onPlace: (placement: Placement) => void
  onClose: (deal: Opportunity, won: boolean) => void
}

export function DealDrawer({ deal, onDismiss, onPlace, onClose }: DealDrawerProps) {
  return (
    <Modal
      open={deal !== undefined}
      placement="side"
      title={deal?.accountName ?? ''}
      onClose={onDismiss}
    >
      {deal && (
        <div className="flex flex-col gap-7">
          <div>
            <p className="text-muted">{deal.title}</p>
            <p className="mt-1 text-4xl font-extrabold tabular-nums">{formatMoney(deal.amount)}</p>
            <p className="mt-2 text-sm text-muted">
              {deal.code}, RUC {deal.accountTaxId}, a cargo de {deal.ownerName}
            </p>
          </div>
          {isOpen(deal) ? (
            <OpenDeal deal={deal} onDismiss={onDismiss} onPlace={onPlace} onClose={onClose} />
          ) : (
            <ClosedDeal deal={deal} />
          )}
        </div>
      )}
    </Modal>
  )
}

function OpenDeal({
  deal,
  onDismiss,
  onPlace,
  onClose,
}: Omit<DealDrawerProps, 'deal'> & { deal: Opportunity }) {
  return (
    <>
      <StageTrack
        stage={deal.stage}
        onChange={(stage) => onPlace({ deal, stage, expectedClose: deal.expectedClose })}
      />
      <div>
        <p className="mb-4 font-semibold">
          {relativeDay(toDay(deal.expectedClose), today())}, el {formatLongDay(deal.expectedClose)}
        </p>
        <EditOpportunityForm
          key={`${deal.id}-${deal.expectedClose}`}
          opportunity={deal}
          onDone={onDismiss}
        />
      </div>
      <div className="border-t border-line pt-5">
        <div className="flex gap-2">
          <Button className="flex-1" disabled={!canWin(deal)} onClick={() => onClose(deal, true)}>
            Marcar ganada
          </Button>
          <Button variant="secondary" className="flex-1" onClick={() => onClose(deal, false)}>
            Marcar perdida
          </Button>
        </div>
        {!canWin(deal) && (
          <p className="mt-2 text-sm text-muted">Se gana desde propuesta o negociación.</p>
        )}
      </div>
    </>
  )
}

function ClosedDeal({ deal }: { deal: Opportunity }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <Badge tone={deal.stage === 'Won' ? 'success' : 'danger'}>{stageLabels[deal.stage]}</Badge>
      {deal.closedAt && <p>Cerrada el {formatDate(deal.closedAt)}.</p>}
      {deal.lostReason && <p>Motivo: {deal.lostReason}</p>}
      <p className="text-sm text-muted">Una oportunidad cerrada ya no cambia.</p>
    </div>
  )
}
