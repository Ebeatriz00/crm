import { ImportPanel } from '../features/imports/ImportPanel'
import { PageHeader } from '../shared/ui/PageHeader'

export function ImportPage() {
  return (
    <>
      <PageHeader
        title="Importar oportunidades"
        description="Carga masiva desde Excel con validación previa."
      />
      <ImportPanel />
    </>
  )
}
