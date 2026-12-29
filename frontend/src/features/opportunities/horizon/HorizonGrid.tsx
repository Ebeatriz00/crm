import { formatDay, fromDay } from '../../../shared/format/days'
import { LANE_HEIGHT, monthStarts, type TimeScale } from './scale'

type HorizonGridProps = { scale: TimeScale; today: number; lanes: number }

const month = new Intl.DateTimeFormat('es-PE', { month: 'long', timeZone: 'UTC' })

export function HorizonGrid({ scale, today, lanes }: HorizonGridProps) {
  const todayX = scale.toX(today)

  return (
    <div aria-hidden className="pointer-events-none">
      <div
        className="absolute inset-y-0 left-0 bg-[repeating-linear-gradient(135deg,#cf3a201c_0_6px,transparent_6px_12px)]"
        style={{ width: todayX }}
      />
      {monthStarts(scale).map((day) => (
        <div
          key={day}
          className="absolute inset-y-0 border-l border-line"
          style={{ left: scale.toX(day) }}
        >
          <span className="absolute bottom-full left-0 pb-2 pl-1 text-xs font-medium text-muted capitalize">
            {month.format(Date.parse(fromDay(day)))}
          </span>
        </div>
      ))}
      {Array.from({ length: lanes - 1 }, (_, index) => (
        <div
          key={index}
          className="absolute inset-x-0 border-t border-line"
          style={{ top: (index + 1) * LANE_HEIGHT }}
        />
      ))}
      <div className="absolute -top-9 bottom-0 border-l-2 border-coral" style={{ left: todayX }}>
        <span className="absolute bottom-full left-0 -translate-x-1/2 rounded bg-coral px-2 py-0.5 text-xs font-bold whitespace-nowrap text-white">
          Hoy, {formatDay(today)}
        </span>
      </div>
    </div>
  )
}
