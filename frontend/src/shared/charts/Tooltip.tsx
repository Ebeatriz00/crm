import type { TooltipState } from './useTooltip'

export function Tooltip({ tooltip }: { tooltip: TooltipState }) {
  if (!tooltip) return null

  return (
    <div
      role="tooltip"
      style={{ left: tooltip.x + 12, top: tooltip.y - 36 }}
      className="pointer-events-none fixed z-10 whitespace-pre rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs text-white shadow-lg"
    >
      {tooltip.content}
    </div>
  )
}
