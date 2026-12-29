import { ColumnChart } from '../../shared/charts/ColumnChart'
import { DataTable } from '../../shared/charts/DataTable'
import { Legend } from '../../shared/charts/Legend'
import { series } from '../../shared/charts/palette'
import { formatMoney } from '../../shared/format/format'
import { Card } from '../../shared/ui/Card'
import type { Dashboard } from './api'

const month = new Intl.DateTimeFormat('es-PE', { month: 'short', year: '2-digit', timeZone: 'UTC' })
const chartSeries = [
  { label: 'Ganado', color: series.first },
  { label: 'Perdido', color: series.second },
]

export function MonthChart({ months }: { months: Dashboard['months'] }) {
  const groups = months.map((m) => ({
    label: month.format(new Date(`${m.month}-01`)),
    values: [m.won, m.lost],
  }))

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Cierres por mes</h2>
        <Legend items={chartSeries} />
      </div>
      <ColumnChart series={chartSeries} groups={groups} />
      <DataTable
        headers={['Mes', 'Ganado', 'Perdido']}
        rows={groups.map((g) => [g.label, formatMoney(g.values[0]), formatMoney(g.values[1])])}
      />
    </Card>
  )
}
