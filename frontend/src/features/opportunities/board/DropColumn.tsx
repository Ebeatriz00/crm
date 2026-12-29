import { useState, type ReactNode } from 'react'
import { cn } from '../../../shared/ui/cn'

type DropColumnProps = {
  label: string
  header: ReactNode
  accepts: boolean
  className?: string
  onDrop: () => void
  onEnter: () => void
  children: ReactNode
}

export function DropColumn({
  label,
  header,
  accepts,
  className,
  onDrop,
  onEnter,
  children,
}: DropColumnProps) {
  const [over, setOver] = useState(false)

  return (
    <section
      aria-label={label}
      className={cn(
        'flex w-[80vw] shrink-0 snap-start flex-col rounded-panel p-3 transition-colors sm:w-72 lg:w-auto',
        over && accepts ? 'bg-accent-50 ring-2 ring-accent-600' : 'bg-line/45',
        className,
      )}
      onDragOver={(event) => {
        if (!accepts) return
        event.preventDefault()
        if (over) return
        setOver(true)
        onEnter()
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        setOver(false)
        onDrop()
      }}
    >
      {header}
      {children}
    </section>
  )
}
