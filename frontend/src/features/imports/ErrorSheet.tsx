import type { ImportError } from './api'
import { errorGrid, importColumns } from './errorGrid'

const cell = 'border-r border-b border-line px-3 py-2.5 text-left align-top'
const letter = (index: number) => String.fromCharCode(65 + index)

export function ErrorSheet({ errors }: { errors: ImportError[] }) {
  return (
    <div
      role="region"
      aria-label="Errores del archivo"
      tabIndex={0}
      className="overflow-x-auto rounded-control border-t border-l border-line bg-surface"
    >
      <table className="w-full min-w-[52rem] border-separate border-spacing-0 text-sm">
        <thead className="bg-canvas">
          <tr>
            <th className={cell}>Fila</th>
            {importColumns.map((column, index) => (
              <th key={column} className={cell}>
                <span aria-hidden className="mr-2 font-normal text-muted">
                  {letter(index)}
                </span>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {errorGrid(errors).map(({ row, cells }) => (
            <tr key={row}>
              <th scope="row" className={`${cell} bg-canvas tabular-nums`}>
                {row}
              </th>
              {cells.map((message, index) => (
                <td
                  key={importColumns[index]}
                  className={`${cell} ${message ? 'bg-red-50 font-medium text-red-800 ring-2 ring-coral ring-inset' : ''}`}
                >
                  {message}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
