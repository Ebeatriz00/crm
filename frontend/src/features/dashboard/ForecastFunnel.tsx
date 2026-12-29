import { formatMoney } from '../../shared/format/format'
import { DataTable } from '../../shared/charts/DataTable'
import { Card } from '../../shared/ui/Card'
import { stageProbability } from '../opportunities/forecast'
import { stageLabels } from '../opportunities/labels'
import { stageStyles } from '../opportunities/stageStyles'
import type { Dashboard } from './api'

export function ForecastFunnel({ dashboard }: { dashboard: Dashboard }) {
  const largest = Math.max(1, ...dashboard.stages.map(({ amount }) => amount))

  return (
    <Card>
      <h2 className="text-lg font-bold">De lo abierto a lo probable</h2>
      <p className="mt-1 text-sm text-muted">
        La barra clara es el monto de la etapa. La oscura, lo que se espera ganar según su
        probabilidad.
      </p>
      <ul className="mt-5 flex flex-col gap-4">
        {dashboard.stages.map(({ stage, amount, count }) => {
          const expected = (amount * stageProbability[stage]) / 100
          return (
            <li key={stage}>
              <p className="mb-1.5 flex flex-wrap justify-between gap-x-3 text-sm">
                <span className="font-semibold">
                  {stageLabels[stage]}{' '}
                  <span className="font-normal text-muted">
                    {count} al {stageProbability[stage]} %
                  </span>
                </span>
                <span className="tabular-nums">
                  <strong>{formatMoney(expected)}</strong> de {formatMoney(amount)}
                </span>
              </p>
              <div
                className="h-7 rounded-md bg-accent-600/20"
                style={{ width: `${(amount / largest) * 100}%` }}
              >
                <div
                  className={`h-full rounded-md ${stageStyles[stage]}`}
                  style={{ width: `${stageProbability[stage]}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
      <DataTable
        headers={['Etapa', 'Oportunidades', 'Monto']}
        rows={dashboard.stages.map((s) => [stageLabels[s.stage], s.count, formatMoney(s.amount)])}
      />
    </Card>
  )
}
