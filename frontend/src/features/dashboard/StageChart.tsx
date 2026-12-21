import { BarList } from '../../shared/charts/BarList'
import { DataTable } from '../../shared/charts/DataTable'
import { series } from '../../shared/charts/palette'
import { formatMoney } from '../../shared/format/format'
import { Card } from '../../shared/ui/Card'
import { stageLabels } from '../opportunities/labels'
import type { Dashboard } from './api'

export function StageChart({ stages }: { stages: Dashboard['stages'] }) {
  return (
    <Card>
      <h2 className="mb-4 font-semibold">Monto abierto por etapa</h2>
      <BarList
        rows={stages.map((s) => ({
          label: stageLabels[s.stage],
          segments: [{ label: 'Monto', value: s.amount, color: series.first }],
        }))}
      />
      <DataTable
        headers={['Etapa', 'Oportunidades', 'Monto']}
        rows={stages.map((s) => [stageLabels[s.stage], s.count, formatMoney(s.amount)])}
      />
    </Card>
  )
}
