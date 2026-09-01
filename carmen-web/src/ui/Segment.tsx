import clsx from 'clsx'

export interface SegmentOption<T extends string = string> {
  value: T
  label: string
}

interface SegmentProps<T extends string = string> {
  options: SegmentOption<T>[]
  value: T
  onChange: (v: T) => void
  className?: string
}

/** Pill group of buttons, one active — replaces `ion-segment`. */
export default function Segment<T extends string = string>({ options, value, onChange, className }: SegmentProps<T>) {
  return (
    <div
      role="radiogroup"
      className={clsx('inline-flex p-1 rounded-pill bg-hairline-soft border border-hairline', className)}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={clsx(
              'h-button px-4 h-9 rounded-pill transition-colors',
              active ? 'bg-ink text-canvas' : 'text-ink hover:bg-canvas/60',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
