import { CircleCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '../../shared/ui/Button'
import type { ImportResult } from './api'
import { ErrorSheet } from './ErrorSheet'

type ImportResultViewProps = { result: ImportResult; importing: boolean; onImport: () => void }

export function ImportResultView({ result, importing, onImport }: ImportResultViewProps) {
  if (result.imported > 0)
    return (
      <Ready title={`Se importaron ${result.imported} oportunidades`}>
        <Link to="/pipeline" className="font-semibold text-accent-600 underline">
          Verlas en el pipeline
        </Link>
      </Ready>
    )

  if (result.errors.length === 0)
    return (
      <Ready title={`Todo correcto en ${result.rows} filas`}>
        <Button loading={importing} onClick={onImport}>
          Importar {result.rows} oportunidades
        </Button>
      </Ready>
    )

  return (
    <section>
      <h2 className="text-lg font-bold">
        {result.errors.length} errores en {result.rows} filas
      </h2>
      <p className="mt-1 mb-4 text-sm text-muted">
        No se importó nada. Corrige estas celdas en tu archivo y vuelve a soltarlo.
      </p>
      <ErrorSheet errors={result.errors} />
    </section>
  )
}

function Ready({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-panel bg-emerald-50 p-6 text-emerald-900">
      <p className="flex items-center gap-3 text-lg font-bold">
        <CircleCheck className="size-6" aria-hidden />
        {title}
      </p>
      {children}
    </div>
  )
}
