import type { HTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padded?: boolean
}

export default function Card({ children, padded = true, className, ...rest }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-canvas border border-hairline rounded-xl shadow-card',
        padded && 'p-5',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx('mb-2', className)}>{children}</div>
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={clsx('h-card-title', className)}>{children}</h3>
}

export function CardDesc({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={clsx('h-card-desc', className)}>{children}</p>
}
