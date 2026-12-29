import { formatMoney } from '../format/format'
import { Tooltip } from './Tooltip'
import { useTooltip } from './useTooltip'

export type ColumnSeries = { label: string; color: string }
export type ColumnGroup = { label: string; values: number[] }

const HEIGHT = 280

export function ColumnChart({ series, groups }: { series: ColumnSeries[]; groups: ColumnGroup[] }) {
  const { tooltip, bind } = useTooltip()
  const max = Math.max(1, ...groups.flatMap((group) => group.values))

  return (
    <div>
      <div className="flex items-end gap-2 border-b border-line" style={{ height: HEIGHT }}>
        {groups.map((group) => (
          <div
            key={group.label}
            {...bind(
              `${group.label}\n${series.map((s, i) => `${s.label}: ${formatMoney(group.values[i])}`).join('\n')}`,
            )}
            className="flex h-full flex-1 items-end justify-center gap-0.5 rounded hover:bg-canvas"
          >
            {group.values.map((value, i) => (
              <div
                key={series[i].label}
                className="w-full max-w-6 rounded-t"
                style={{ height: `${(value / max) * 100}%`, background: series[i].color }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-2 text-xs text-muted">
        {groups.map((group) => (
          <span key={group.label} className="flex-1 text-center">
            {group.label}
          </span>
        ))}
      </div>
      <Tooltip tooltip={tooltip} />
    </div>
  )
}
