import { useState, type FocusEvent, type MouseEvent } from 'react'

export type TooltipState = { x: number; y: number; content: string } | null

export function useTooltip() {
  const [tooltip, setTooltip] = useState<TooltipState>(null)

  const bind = (content: string) => ({
    role: 'img',
    tabIndex: 0,
    'aria-label': content,
    onMouseMove: (e: MouseEvent) => setTooltip({ x: e.clientX, y: e.clientY, content }),
    onFocus: (e: FocusEvent<Element>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      setTooltip({ x: rect.left + rect.width / 2, y: rect.top, content })
    },
    onMouseLeave: () => setTooltip(null),
    onBlur: () => setTooltip(null),
  })

  return { tooltip, bind }
}
