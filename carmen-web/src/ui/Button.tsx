import type { ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

type Variant = 'primary' | 'outline' | 'ghost' | 'danger' | 'success'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  fullWidth?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-ink text-canvas border border-ink hover:opacity-90',
  outline: 'bg-transparent text-ink border border-hairline hover:bg-hairline-soft',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-hairline-soft',
  danger: 'bg-danger text-white border border-danger hover:opacity-90',
  success: 'bg-success text-white border border-success hover:opacity-90',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px] gap-1.5',
  md: 'h-11 px-5 text-[15px] gap-2',
  lg: 'h-14 px-7 text-[16px] gap-2.5',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'h-button inline-flex items-center justify-center rounded-pill transition-all duration-150',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        'motion-safe:hover:enabled:-translate-y-[1px] motion-reduce:hover:enabled:translate-y-0',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled}
      {...rest}
    >
      {icon}
      {children}
    </button>
  )
}
