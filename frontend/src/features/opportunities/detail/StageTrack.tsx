import { cn } from '../../../shared/ui/cn'
import { openStages, stageLabels } from '../labels'
import { stageProbability } from '../forecast'
import { stageStyles } from '../stageStyles'
import type { Stage } from '../types'

type StageTrackProps = { stage: Stage; onChange: (stage: Stage) => void }

export function StageTrack({ stage, onChange }: StageTrackProps) {
  const current = openStages.indexOf(stage)

  return (
    <div role="group" aria-label="Etapa" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
      {openStages.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === stage}
          onClick={() => onChange(option)}
          className={cn(
            'rounded-control px-3 py-2.5 text-left text-sm font-semibold transition-colors',
            index === current
              ? stageStyles[option]
              : 'bg-canvas text-ink ring-1 ring-line ring-inset hover:bg-accent-50',
          )}
        >
          {stageLabels[option]}
          <span className="block text-xs font-normal">{stageProbability[option]} %</span>
        </button>
      ))}
    </div>
  )
}
