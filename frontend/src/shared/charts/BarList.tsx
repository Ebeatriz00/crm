import { Tooltip } from './Tooltip'
import { useTooltip } from './useTooltip'

export type BarSegment = { label: string; value: number; color: string }
export type BarRow = { label: string; segments: BarSegment[] }

export function BarList({ rows }: { rows: BarRow[] }) {
  const { tooltip, bind } = useTooltip()
  const max = Math.max(1, ...rows.map((row) => total(row)))

  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[7rem_1fr] items-center gap-3 text-sm">
          <span className="truncate text-slate-600">{row.label}</span>
          <div className="flex items-center gap-2">
            <div className="flex h-4 gap-0.5" style={{ width: `${(total(row) / max) * 85}%` }}>
              {row.segments
                .filter((segment) => segment.value > 0)
                .map((segment, i, visible) => (
                  <div
                    key={segment.label}
                    {...bind(`${row.label}\n${segment.label}: ${segment.value}`)}
                    className="h-full outline-offset-2"
                    style={{
                      flexGrow: segment.value,
                      background: segment.color,
                      borderRadius: i === visible.length - 1 ? '0 4px 4px 0' : 0,
                    }}
                  />
                ))}
            </div>
            <span className="text-xs tabular-nums text-slate-600">{total(row)}</span>
          </div>
        </div>
      ))}
      <Tooltip tooltip={tooltip} />
    </div>
  )
}

const total = (row: BarRow) => row.segments.reduce((sum, segment) => sum + segment.value, 0)
