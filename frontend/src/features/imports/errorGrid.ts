import type { ImportError } from './api'

export const importColumns = [
  'Empresa',
  'RUC',
  'Oportunidad',
  'Monto',
  'Cierre estimado',
  'Responsable',
]

export function errorGrid(errors: ImportError[]) {
  const rows = [...new Set(errors.map(({ row }) => row))].sort((a, b) => a - b)
  return rows.map((row) => ({
    row,
    cells: importColumns.map((column) =>
      errors
        .filter((error) => error.row === row && error.column === column)
        .map(({ message }) => message)
        .join(' '),
    ),
  }))
}
