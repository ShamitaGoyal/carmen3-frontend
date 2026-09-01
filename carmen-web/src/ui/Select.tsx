import { useId, type SelectHTMLAttributes } from 'react'
import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label: string
  options: SelectOption[]
  placeholder?: string
}

/** Native `<select>`, styled — replaces `ion-select` popover. */
export default function Select({ label, options, placeholder, id, className, ...rest }: SelectProps) {
  const autoId = useId()
  const selectId = id ?? autoId
  return (
    <div>
      <label htmlFor={selectId} className="h-caption block mb-1.5">
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          className={clsx(
            'w-full h-12 rounded-md border border-hairline bg-canvas px-4 pr-9 text-[15px] text-ink appearance-none',
            'focus:border-accent-blue focus:outline-none',
            className,
          )}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted" />
      </div>
    </div>
  )
}
