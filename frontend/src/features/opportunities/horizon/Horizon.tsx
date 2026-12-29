import { useState } from 'react'
import { fromDay, toDay, today as currentDay } from '../../../shared/format/days'
import { useElementWidth } from '../../../shared/motion/useElementWidth'
import type { Placement } from '../api'
import { openStages } from '../labels'
import type { Opportunity } from '../types'
import { DealBubble } from './DealBubble'
import { DealTooltip } from './DealTooltip'
import { DropPreview } from './DropPreview'
import { HorizonGrid } from './HorizonGrid'
import { LaneLabels } from './LaneLabels'
import { LANE_HEIGHT, laneAt, radiusFor, timeScale, type TimeScale } from './scale'
import { swarm } from './swarm'
import { useBubbleDrag, type BubbleDrag } from './useBubbleDrag'

type HorizonProps = {
  deals: Opportunity[]
  onPlace: (placement: Placement) => void
  onOpen: (id: string) => void
  onPreview: (placement: Placement | null) => void
}

const DATE_SNAP_PX = 10

const layOut = (deals: Opportunity[], scale: TimeScale) => {
  const largest = Math.max(0, ...deals.map((deal) => deal.amount))
  return openStages.flatMap((stage, lane) => {
    const items = deals
      .filter((deal) => deal.stage === stage)
      .map((deal) => ({
        id: deal.id,
        deal,
        x: scale.toX(toDay(deal.expectedClose)),
        radius: radiusFor(deal.amount, largest),
      }))
    const rows = swarm(items, LANE_HEIGHT)
    return items.map((item) => ({ ...item, y: lane * LANE_HEIGHT + rows.get(item.id)! }))
  })
}

export function Horizon({ deals, onPlace, onOpen, onPreview }: HorizonProps) {
  const { ref, width } = useElementWidth<HTMLDivElement>()
  const [hovered, setHovered] = useState<string | null>(null)
  const today = currentDay()
  const scale = timeScale(
    deals.map((deal) => toDay(deal.expectedClose)),
    today,
    width,
  )
  const bubbles = width > 0 ? layOut(deals, scale) : []

  const targetOf = ({ id, deltaX, deltaY }: BubbleDrag) => {
    const bubble = bubbles.find((item) => item.id === id)!
    const lane = laneAt(bubble.y + deltaY, openStages.length)
    const original = toDay(bubble.deal.expectedClose)
    const day = Math.abs(deltaX) < DATE_SNAP_PX ? original : scale.toDay(bubble.x + deltaX)
    return { lane, day, deal: bubble.deal, stage: openStages[lane], expectedClose: fromDay(day) }
  }

  const { drag, bind } = useBubbleDrag({
    onOpen,
    onDrop: (dropped) => {
      const { deal, stage, expectedClose } = targetOf(dropped)
      onPlace({ deal, stage, expectedClose })
    },
  })
  const target = drag && targetOf(drag)
  const tooltip = !drag && bubbles.find((bubble) => bubble.id === hovered)

  return (
    <div className="overflow-x-auto rounded-panel border border-line bg-surface">
      <div className="min-w-[56rem] pt-16 pb-9">
        <div className="flex border-y border-line">
          <LaneLabels deals={deals} />
          <div
            ref={ref}
            className="relative min-w-0 flex-1"
            style={{ height: LANE_HEIGHT * openStages.length }}
            onPointerMove={() => target && onPreview(target)}
            onPointerUp={() => onPreview(null)}
            onPointerCancel={() => onPreview(null)}
          >
            {width > 0 && (
              <>
                {target && (
                  <DropPreview
                    lane={target.lane}
                    stage={target.stage}
                    day={target.day}
                    x={scale.toX(target.day)}
                  />
                )}
                <HorizonGrid scale={scale} today={today} lanes={openStages.length} />
              </>
            )}
            {bubbles.map(({ id, deal, x, y, radius }) => {
              const dragging = drag?.id === id
              return (
                <DealBubble
                  key={id}
                  deal={deal}
                  x={dragging ? x + drag.deltaX : x}
                  y={dragging ? y + drag.deltaY : y}
                  radius={radius}
                  overdue={toDay(deal.expectedClose) < today}
                  dragging={dragging}
                  onPointerEnter={() => setHovered(id)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(id)}
                  onBlur={() => setHovered(null)}
                  {...bind(id)}
                />
              )
            })}
            {tooltip && (
              <DealTooltip
                deal={tooltip.deal}
                x={tooltip.x}
                y={
                  tooltip.y < 110 ? tooltip.y + tooltip.radius + 8 : tooltip.y - tooltip.radius - 8
                }
                today={today}
                width={width}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
