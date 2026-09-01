import { useState } from 'react'
import clsx from 'clsx'
import Button from '../../../ui/Button'

interface RadioScaleProps {
  scale: number
  onSubmit: (value: string) => void
}

/** Horizontal 1..N radio row with a "Neutral" mid-label, custom-styled dots + Submit. */
export default function RadioScale({ scale, onSubmit }: RadioScaleProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const options = Array.from({ length: scale }, (_, i) => i + 1)
  const midpoint = Math.ceil((scale + 1) / 2)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        {options.map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`${n} of ${scale}`}
            onClick={() => setSelected(n)}
            className="flex flex-col items-center gap-1.5"
          >
            <span
              className={clsx(
                'flex items-center justify-center w-[30px] h-[30px] rounded-full border-2 transition-colors',
                selected === n ? 'border-teal-deep' : 'border-hairline',
              )}
            >
              {selected === n && <span className="w-4 h-4 rounded-full bg-teal-deep" />}
            </span>
            <span className="h-caption">{n}</span>
          </button>
        ))}
      </div>
      <p className="h-caption text-center">Neutral at {midpoint}</p>
      <Button fullWidth disabled={selected === null} onClick={() => onSubmit(String(selected))}>
        Submit
      </Button>
    </div>
  )
}
