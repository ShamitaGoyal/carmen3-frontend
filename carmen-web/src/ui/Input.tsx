import { useId, useState, type InputHTMLAttributes } from 'react'
import clsx from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

/** Floating-label text/number/password input, replacing `ion-input`. */
export default function Input({ label, className, id, value, defaultValue, onFocus, onBlur, ...rest }: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const [focused, setFocused] = useState(false)
  const hasValue = value !== undefined ? String(value).length > 0 : Boolean(defaultValue)
  const floated = focused || hasValue

  return (
    <div className="relative">
      <input
        id={inputId}
        className={clsx(
          'peer w-full h-14 rounded-md border border-hairline bg-canvas px-4 pt-4 text-[15px] text-ink',
          'focus:border-accent-blue focus:outline-none',
          className,
        )}
        value={value}
        defaultValue={defaultValue}
        onFocus={(e) => {
          setFocused(true)
          onFocus?.(e)
        }}
        onBlur={(e) => {
          setFocused(false)
          onBlur?.(e)
        }}
        placeholder=" "
        {...rest}
      />
      <label
        htmlFor={inputId}
        className={clsx(
          'absolute left-4 text-ink-muted transition-all pointer-events-none',
          floated ? 'top-1.5 text-[11px]' : 'top-1/2 -translate-y-1/2 text-[15px]',
        )}
      >
        {label}
      </label>
    </div>
  )
}
