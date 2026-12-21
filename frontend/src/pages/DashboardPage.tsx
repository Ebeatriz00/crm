import { MonthChart } from '../features/dashboard/MonthChart'
import { StageChart } from '../features/dashboard/StageChart'
import { StatTiles } from '../features/dashboard/StatTiles'
import { useDashboard } from '../features/dashboard/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function DashboardPage() {
  const dashboard = useDashboard()

  return (
    <>
      <PageHeader
        title="Panel comercial"
        description="Pipeline abierto y cierres de los últimos 6 meses."
      />
      <QueryState query={dashboard}>
        {(data) => (
          <div className="flex flex-col gap-6">
            <StatTiles dashboard={data} />
            <div className="grid gap-6 lg:grid-cols-2">
              <StageChart stages={data.stages} />
              <MonthChart months={data.months} />
            </div>
          </div>
        )}
      </QueryState>
    </>
  )
}
