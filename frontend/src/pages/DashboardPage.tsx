import { useDashboard } from '../features/dashboard/api'
import { ClosingLists } from '../features/dashboard/ClosingLists'
import { ForecastFunnel } from '../features/dashboard/ForecastFunnel'
import { Headline } from '../features/dashboard/Headline'
import { MonthChart } from '../features/dashboard/MonthChart'
import { useOpportunities } from '../features/opportunities/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function DashboardPage() {
  const dashboard = useDashboard()
  const opportunities = useOpportunities()

  return (
    <>
      <PageHeader title="Resultados" />
      <div className="flex flex-col gap-6">
        <QueryState query={dashboard}>
          {(data) => (
            <>
              <Headline dashboard={data} />
              <div className="grid gap-6 lg:grid-cols-2">
                <ForecastFunnel dashboard={data} />
                <MonthChart months={data.months} />
              </div>
            </>
          )}
        </QueryState>
        <QueryState query={opportunities}>{(deals) => <ClosingLists deals={deals} />}</QueryState>
      </div>
    </>
  )
}
