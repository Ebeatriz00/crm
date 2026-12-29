import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ApiError, API_URL, downloadFile } from '../../shared/api/http'
import { sessionStore } from '../../shared/auth/session'

export type ImportError = { row: number; column: string; message: string }
export type ImportResult = { rows: number; imported: number; errors: ImportError[] }

async function upload(file: File, dryRun: boolean): Promise<ImportResult> {
  const body = new FormData()
  body.append('file', file)
  const response = await fetch(`${API_URL}/api/imports/opportunities?dryRun=${dryRun}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${sessionStore.get()?.accessToken}` },
    body,
  })
  if (!response.ok) throw new ApiError(response.status, await response.json().catch(() => ({})))
  return response.json()
}

export const downloadTemplate = () => downloadFile('/api/imports/template')

export const useImport = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ file, dryRun }: { file: File; dryRun: boolean }) => upload(file, dryRun),
    onSuccess: (result) => {
      if (result.imported > 0) return queryClient.invalidateQueries()
    },
  })
}
