import type { InputHTMLAttributes } from 'react'
import clsx from 'clsx'

interface RangeProps extends InputHTMLAttributes<HTMLInputElement> {
  minLabel?: string
  maxLabel?: string
}

/** Wraps `<input type="range">` with snap steps, replacing `ion-range`. */
export default function Range({ minLabel, maxLabel, className, ...rest }: RangeProps) {
  return (
    <div className="w-full">
      <input
        type="range"
        className={clsx(
          'w-full h-2 rounded-full bg-hairline-soft appearance-none cursor-pointer accent-ink',
          className,
        )}
        {...rest}
      />
      {(minLabel || maxLabel) && (
        <div className="flex justify-between mt-1.5 h-caption">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  )
}
