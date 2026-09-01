import type { ReactNode } from 'react'
import clsx from 'clsx'
import Button from '../../ui/Button'
import StatusChip from '../../ui/StatusChip'

export type ModuleStatus = 'ready' | 'locked' | 'done'

interface SessionModuleCardProps {
  stepNumber: number
  status: ModuleStatus
  title: string
  description: string
  metaText?: string
  icon: ReactNode
  buttonLabel: string
  onClick: () => void
}

const CHIP: Record<ModuleStatus, { tone: 'ready' | 'locked' | 'done'; label: string }> = {
  ready: { tone: 'ready', label: 'BEGIN HERE' },
  locked: { tone: 'locked', label: 'NOT STARTED YET' },
  done: { tone: 'done', label: 'DONE' },
}

export default function SessionModuleCard({
  stepNumber,
  status,
  title,
  description,
  metaText,
  icon,
  buttonLabel,
  onClick,
}: SessionModuleCardProps) {
  const chip = CHIP[status]
  const locked = status === 'locked'
  return (
    <div
      className={clsx(
        'flex flex-col gap-3 rounded-xl border p-10 shadow-card bg-canvas',
        locked ? 'border-locked-line' : 'border-hairline'
      )}
    >
      <div className="flex items-start justify-between">
        <div
          className={clsx(
            'flex items-center justify-center w-10 h-10 rounded-full',
            status === 'done' && 'bg-success-soft text-success',
            status === 'ready' && 'bg-sage text-teal-deep',
            status === 'locked' && 'bg-locked-bg text-locked-ink',
          )}
        >
          {icon}
        </div>
        <StatusChip tone={chip.tone} label={chip.label} />
      </div>

      <div>
        <p className="h-caption mb-0.5">Step {stepNumber}</p>
        <h3 className="h-card-title">{title}</h3>
        <p className="h-card-desc mt-1">{description}</p>
        {metaText && <p className="h-caption mt-1">{metaText}</p>}
      </div>

      <Button
        variant={status === 'done' ? 'outline' : 'primary'}
        size="sm"
        fullWidth
        disabled={locked}
        onClick={onClick}
        className="mt-auto"
      >
        {buttonLabel}
      </Button>
    </div>
  )
}
