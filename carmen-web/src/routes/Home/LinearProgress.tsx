import clsx from 'clsx'

interface LinearProgressProps {
  value: number
  max?: number
  fill?: 'success' | 'ink'
  showStartDot?: boolean
  className?: string
  label?: string
}

export default function LinearProgress({
  value,
  max = 100,
  fill = 'success',
  showStartDot = false,
  className,
  label,
}: LinearProgressProps) {
  const clampedMax = max <= 0 ? 1 : max
  const percent = Math.min(100, Math.max(0, (value / clampedMax) * 100))
  return (
    <div
      className={clsx('relative', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={clampedMax}
      aria-valuenow={Math.min(value, clampedMax)}
    >
      <div className="h-2 rounded-pill bg-hairline-soft overflow-hidden">
        <div
          className={clsx(
            'h-full rounded-pill transition-all',
            fill === 'success' ? 'bg-success' : 'bg-ink',
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showStartDot && (
        <span
          aria-hidden
          className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-ink"
        />
      )}
    </div>
  )
}
