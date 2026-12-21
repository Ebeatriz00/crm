import { formatMoney } from '../../shared/format/format'
import { Card } from '../../shared/ui/Card'
import type { Dashboard } from './api'

export function StatTiles({ dashboard }: { dashboard: Dashboard }) {
  const tiles = [
    { label: 'Pipeline abierto', value: formatMoney(dashboard.openPipeline) },
    { label: 'Pronóstico ponderado', value: formatMoney(dashboard.weightedForecast) },
    { label: 'Oportunidades abiertas', value: dashboard.openCount },
    { label: 'Tasa de cierre (6 meses)', value: `${dashboard.winRate} %` },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {tiles.map((tile) => (
        <Card key={tile.label}>
          <p className="text-sm text-slate-500">{tile.label}</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{tile.value}</p>
        </Card>
      ))}
    </div>
  )
}
