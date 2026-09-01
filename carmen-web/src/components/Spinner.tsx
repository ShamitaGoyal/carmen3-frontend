import clsx from 'clsx'

interface SpinnerProps {
  message?: string
  size?: number
  className?: string
}

export default function Spinner({ message, size = 28, className }: SpinnerProps) {
  return (
    <div className={clsx('flex flex-col items-center justify-center gap-3 py-10', className)} role="status">
      <span
        className="animate-spin rounded-full border-2 border-hairline border-t-teal-deep"
        style={{ width: size, height: size }}
      />
      {message && <p className="h-body-muted">{message}</p>}
    </div>
  )
}
