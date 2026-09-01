import clsx from 'clsx'
import { Check } from 'lucide-react'

interface CircleProgressBarProps {
  total: number
  current: number // 1-indexed current step
}

/**
 * Section 6 fix #6: the one progress-indicator pattern used everywhere a "step N of M" is
 * shown — the strategy-interaction step tracker and the /progressbar demo both use this.
 */
export default function CircleProgressBar({ total, current }: CircleProgressBarProps) {
  const steps = Array.from({ length: total }, (_, i) => i + 1)
  return (
    <div className="flex items-center w-full" role="progressbar" aria-valuenow={current} aria-valuemin={1} aria-valuemax={total}>
      {steps.map((step, i) => {
        const completed = step < current
        const isCurrent = step === current
        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div
              className={clsx(
                'flex items-center justify-center w-8 h-8 rounded-full border-2 shrink-0 text-[13px] font-semibold transition-colors',
                completed && 'bg-ink border-ink text-canvas',
                isCurrent && 'bg-canvas border-teal-deep text-teal-deep ring-4 ring-sage',
                !completed && !isCurrent && 'bg-canvas border-hairline text-ink-muted',
              )}
            >
              {completed ? <Check size={15} /> : step}
            </div>
            {i < steps.length - 1 && (
              <div className={clsx('h-0.5 flex-1 mx-1.5 rounded-full', step < current ? 'bg-ink' : 'bg-hairline')} />
            )}
          </div>
        )
      })}
    </div>
  )
}
