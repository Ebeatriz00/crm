import { useState } from 'react'
import { Alert } from '../../shared/ui/Alert'
import { Button } from '../../shared/ui/Button'
import { Card } from '../../shared/ui/Card'
import { downloadTemplate, useImport } from './api'
import { ImportResultView } from './ImportResultView'

export function ImportPanel() {
  const [file, setFile] = useState<File>()
  const importer = useImport()
  const result = importer.data
  const validated = result && result.errors.length === 0 && result.imported === 0

  const run = (dryRun: boolean) => file && importer.mutate({ file, dryRun })

  return (
    <Card className="flex flex-col gap-4">
      <ol className="list-decimal pl-5 text-sm text-slate-600">
        <li>
          Descarga la{' '}
          <button type="button" className="text-brand-600 underline" onClick={downloadTemplate}>
            plantilla de Excel
          </button>{' '}
          y llénala (máximo 500 filas).
        </li>
        <li>Valida el archivo: se revisan RUC, montos, fechas, responsables y duplicados.</li>
        <li>Si todo está correcto, impórtalo. Las empresas nuevas se crean automáticamente.</li>
      </ol>
      <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
        Archivo .xlsx
        <input
          type="file"
          accept=".xlsx"
          className="text-sm font-normal"
          onChange={(e) => {
            setFile(e.target.files?.[0])
            importer.reset()
          }}
        />
      </label>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          disabled={!file}
          loading={importer.isPending}
          onClick={() => run(true)}
        >
          Validar
        </Button>
        <Button disabled={!validated} loading={importer.isPending} onClick={() => run(false)}>
          Importar
        </Button>
      </div>
      {importer.error && <Alert>{importer.error.message}</Alert>}
      {result && <ImportResultView result={result} />}
    </Card>
  )
}
