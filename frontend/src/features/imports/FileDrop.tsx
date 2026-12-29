import { FileSpreadsheet } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../../shared/ui/cn'

type FileDropProps = { file: File | undefined; onSelect: (file: File) => void }

export function FileDrop({ file, onSelect }: FileDropProps) {
  const [over, setOver] = useState(false)

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault()
        setOver(false)
        const dropped = event.dataTransfer.files[0]
        if (dropped) onSelect(dropped)
      }}
      className={cn(
        'flex cursor-pointer flex-col items-center gap-2 rounded-panel border-2 border-dashed px-6 py-14 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent-600',
        over ? 'border-accent-600 bg-accent-50' : 'border-muted/50 bg-surface hover:bg-accent-50',
      )}
    >
      <FileSpreadsheet className="size-12 text-accent-600" strokeWidth={1.25} aria-hidden />
      <span className="text-xl font-bold break-all">{file?.name ?? 'Suelta aquí tu Excel'}</span>
      <span className="text-sm text-muted">
        {file ? 'Suelta o elige otro archivo para reemplazarlo.' : 'o haz clic para elegirlo'}
      </span>
      <input
        type="file"
        accept=".xlsx"
        className="sr-only"
        aria-label="Archivo .xlsx"
        onChange={(event) => {
          const chosen = event.target.files?.[0]
          event.target.value = ''
          if (chosen) onSelect(chosen)
        }}
      />
    </label>
  )
}
