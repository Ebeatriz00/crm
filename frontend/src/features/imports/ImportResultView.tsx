import { Table } from '../../shared/ui/Table'
import type { ImportResult } from './api'

export function ImportResultView({ result }: { result: ImportResult }) {
  if (result.imported > 0) {
    return (
      <p className="text-sm text-emerald-700">Se importaron {result.imported} oportunidades.</p>
    )
  }

  if (result.errors.length === 0) {
    return (
      <p className="text-sm text-emerald-700">
        Las {result.rows} filas son válidas. Ya puedes importarlas.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-red-700">
        {result.errors.length} errores en {result.rows} filas. Corrige el archivo y vuelve a
        validarlo: no se importa nada hasta que todo esté correcto.
      </p>
      <Table
        rows={result.errors}
        rowKey={(e) => `${e.row}-${e.column}`}
        columns={[
          { header: 'Fila', align: 'right', cell: (e) => e.row },
          { header: 'Columna', cell: (e) => e.column },
          { header: 'Problema', cell: (e) => e.message },
        ]}
      />
    </div>
  )
}
