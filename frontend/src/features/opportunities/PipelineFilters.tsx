import { SegmentedFilter } from '../../shared/ui/SegmentedFilter'
import { Select } from '../../shared/ui/Select'
import { TextField } from '../../shared/ui/TextField'
import type { DealFilters } from './filterDeals'

export type PipelineView = 'horizon' | 'board'

type PipelineFiltersProps = {
  view: PipelineView
  filters: DealFilters
  owners: string[]
  onViewChange: (view: PipelineView) => void
  onChange: (filters: DealFilters) => void
}

const views: Array<{ value: PipelineView; label: string }> = [
  { value: 'horizon', label: 'Horizonte' },
  { value: 'board', label: 'Tablero' },
]

export function PipelineFilters({
  view,
  filters,
  owners,
  onViewChange,
  onChange,
}: PipelineFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap items-end gap-3">
      <SegmentedFilter label="Vista" value={view} options={views} onChange={onViewChange} />
      <TextField
        label="Buscar"
        type="search"
        placeholder="Oportunidad, empresa o RUC"
        className="min-w-0 flex-1 basis-56 sm:max-w-xs"
        value={filters.search}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
      />
      {owners.length > 1 && (
        <Select
          label="Vendedor"
          options={[
            { value: '', label: 'Todo el equipo' },
            ...owners.map((owner) => ({ value: owner, label: owner })),
          ]}
          value={filters.owner}
          onChange={(event) => onChange({ ...filters, owner: event.target.value })}
        />
      )}
    </div>
  )
}
