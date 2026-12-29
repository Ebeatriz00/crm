import { formatMoney } from '../../shared/format/format'
import type { Dashboard } from './api'

export function Headline({ dashboard }: { dashboard: Dashboard }) {
  return (
    <section className="rounded-panel bg-brand-500 p-6 text-white sm:p-9">
      <p className="max-w-3xl text-2xl leading-snug font-bold sm:text-4xl sm:leading-tight">
        De {formatMoney(dashboard.openPipeline)} abiertos, se espera ganar{' '}
        {formatMoney(dashboard.weightedForecast)}.
      </p>
      <p className="mt-4 text-white/85">
        {dashboard.openCount} oportunidades en curso. En los últimos seis meses se ganó el{' '}
        {dashboard.winRate} % de las que se cerraron.
      </p>
    </section>
  )
}
