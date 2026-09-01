import type { ReactNode } from 'react'
import clsx from 'clsx'
import { ChevronRight, RotateCcw } from 'lucide-react'
import Button from '../../ui/Button'
import StatusChip from '../../ui/StatusChip'
import LinearProgress from './LinearProgress'

export type ModuleStatus = 'ready' | 'locked' | 'done'

interface SessionModuleCardProps {
  stepNumber: number
  status: ModuleStatus
  title: string
  description: string
  metaText?: string
  icon: ReactNode
  buttonLabel: string
  percent: number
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
  percent,
  onClick,
}: SessionModuleCardProps) {
  const chip = CHIP[status]
  const locked = status === 'locked'
  return (
    <div
      className={clsx(
        'flex flex-col gap-3.5 rounded-xl border p-6 shadow-card min-h-[216px]',
        status === 'ready' && 'bg-canvas border-sage-line',
        status === 'locked' && 'bg-locked-bg border-locked-line border-dashed',
        status === 'done' && 'bg-success-soft border-success-line',
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          {/* <span
            className={clsx(
              'font-mono text-[12px] w-[26px] h-[26px] rounded-full flex items-center justify-center shrink-0',
              status === 'done' && 'bg-success text-white',
              status === 'ready' && 'bg-sage text-teal-mid',
              status === 'locked' && 'bg-locked-line text-locked-ink',
            )}
          >
            {status === 'done' ? '✓' : stepNumber}
          </span> */}
          <div
            className={clsx(
              'flex items-center justify-center w-11 h-11 rounded-full',
              status === 'done' && 'bg-success text-white',
              // status === 'ready' && 'bg-sage text-teal-deep',
              status === 'locked' && 'bg-locked-line text-locked-ink',
            )}
          >
            {icon}
          </div>
        </div>
        {/* <StatusChip tone={chip.tone} label={chip.label} /> */}
      </div>

      <h2 className={clsx('h-card-title', locked && 'text-locked-ink')}>{title}</h2>
      <p className="h-card-desc flex-grow">{description}</p>

      <div>
        <div className="flex items-center justify-between h-caption mb-2">
          <span>Progress</span>
          <span>{percent}%</span>
        </div>
        <LinearProgress value={percent} fill="ink" showStartDot label={`${title} progress`} />
      </div>

      <div className="flex items-center justify-between gap-3 mt-auto">
        {metaText ? <span className="h-caption">{metaText}</span> : <span />}
        <Button
          variant={status === 'done' ? 'outline' : 'primary'}
          size="sm"
          disabled={locked}
          onClick={onClick}
          icon={status === 'done' ? <RotateCcw size={14} /> : undefined}
          className={clsx(
            'normal-case tracking-normal shrink-0',
            status === 'done' && 'text-success border-success',
            locked && 'text-locked-ink border-locked-line bg-transparent',
          )}
        >
          {buttonLabel}
          {status !== 'done' && <ChevronRight size={14} />}
        </Button>
      </div>
    </div>
  )
}
