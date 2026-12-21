export function DataTable({
  headers,
  rows,
}: {
  headers: string[]
  rows: Array<Array<string | number>>
}) {
  return (
    <details className="mt-3 text-xs">
      <summary className="cursor-pointer text-slate-500">Ver como tabla</summary>
      <table className="mt-2 w-full">
        <thead>
          <tr className="text-left text-slate-500">
            {headers.map((header) => (
              <th key={header} className="py-1 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {rows.map((row) => (
            <tr key={String(row[0])} className="border-t border-slate-100">
              {row.map((cell, i) => (
                <td key={i} className="py-1">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}
