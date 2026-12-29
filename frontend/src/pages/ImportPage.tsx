import { ImportPanel } from '../features/imports/ImportPanel'
import { PageHeader } from '../shared/ui/PageHeader'

export function ImportPage() {
  return (
    <>
      <PageHeader
        title="Importar oportunidades"
        description="Hasta 500 filas por archivo de Excel."
      />
      <ImportPanel />
    </>
  )
}
