import { formatDay } from '../../../shared/format/days'
import { stageLabels } from '../labels'
import type { Stage } from '../types'
import { LANE_HEIGHT } from './scale'

type DropPreviewProps = { lane: number; stage: Stage; day: number; x: number }

export function DropPreview({ lane, stage, day, x }: DropPreviewProps) {
  return (
    <div aria-hidden className="pointer-events-none">
      <div
        className="absolute inset-x-0 bg-accent-50"
        style={{ top: lane * LANE_HEIGHT, height: LANE_HEIGHT }}
      />
      <div className="absolute inset-y-0 z-10 border-l-2 border-ink" style={{ left: x }}>
        <span
          className="absolute left-0 -translate-x-1/2 -translate-y-1/2 rounded bg-ink px-2 py-1 text-xs font-bold whitespace-nowrap text-white"
          style={{ top: lane * LANE_HEIGHT }}
        >
          {stageLabels[stage]}, {formatDay(day)}
        </span>
      </div>
    </div>
  )
}
