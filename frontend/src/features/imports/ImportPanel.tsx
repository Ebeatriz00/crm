import { Download } from 'lucide-react'
import { useState } from 'react'
import { Alert } from '../../shared/ui/Alert'
import { Button } from '../../shared/ui/Button'
import { downloadTemplate, useImport } from './api'
import { FileDrop } from './FileDrop'
import { ImportResultView } from './ImportResultView'

export function ImportPanel() {
  const [file, setFile] = useState<File>()
  const importer = useImport()

  const validate = (selected: File) => {
    setFile(selected)
    importer.mutate({ file: selected, dryRun: true })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-muted">
          Al soltar el archivo se revisan RUC, montos, fechas, responsables y duplicados. Nada se
          guarda hasta que confirmes.
        </p>
        <Button variant="secondary" onClick={downloadTemplate}>
          <Download className="size-4" aria-hidden />
          Descargar plantilla
        </Button>
      </div>
      <FileDrop file={file} onSelect={validate} />
      <div role="status" className="empty:hidden">
        {importer.isPending && <p className="font-semibold">Revisando el archivo…</p>}
      </div>
      {importer.error && <Alert>{importer.error.message}</Alert>}
      {file && importer.data && (
        <ImportResultView
          result={importer.data}
          importing={importer.isPending}
          onImport={() => importer.mutate({ file, dryRun: false })}
        />
      )}
    </div>
  )
}
