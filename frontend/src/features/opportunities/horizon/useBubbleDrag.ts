import { useRef, useState, type PointerEvent } from 'react'

const CLICK_TOLERANCE_PX = 6

export type BubbleDrag = { id: string; deltaX: number; deltaY: number }

type DragHandlers = {
  onDrop: (drag: BubbleDrag) => void
  onOpen: (id: string) => void
}

export function useBubbleDrag({ onDrop, onOpen }: DragHandlers) {
  const origin = useRef({ x: 0, y: 0 })
  const dropped = useRef(false)
  const [drag, setDrag] = useState<BubbleDrag | null>(null)
  const moved =
    drag !== null && Math.hypot(drag.deltaX, drag.deltaY) > CLICK_TOLERANCE_PX ? drag : null

  const bind = (id: string) => ({
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      origin.current = { x: event.clientX, y: event.clientY }
      dropped.current = false
      setDrag({ id, deltaX: 0, deltaY: 0 })
    },
    onPointerMove: (event: PointerEvent<HTMLButtonElement>) => {
      if (!drag) return
      setDrag({
        id,
        deltaX: event.clientX - origin.current.x,
        deltaY: event.clientY - origin.current.y,
      })
    },
    onPointerUp: () => {
      if (moved) {
        dropped.current = true
        onDrop(moved)
      }
      setDrag(null)
    },
    onPointerCancel: () => setDrag(null),
    onClick: () => {
      if (!dropped.current) onOpen(id)
      dropped.current = false
    },
  })

  return { drag: moved, bind }
}
