import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface PageHeaderProps {
  title?: string
  onBack?: () => void
  right?: ReactNode
}

/** `<header>` flex row, replacing `ion-header`/`ion-toolbar`/`ion-title`. */
export default function PageHeader({ title, onBack, right }: PageHeaderProps) {
  const navigate = useNavigate()
  return (
    <header className="flex items-center gap-3 h-14 px-4 border-b border-hairline">
      {onBack && (
        <button
          aria-label="Back"
          onClick={() => (onBack === undefined ? navigate(-1) : onBack())}
          className="w-9 h-9 -ml-2 flex items-center justify-center rounded-full hover:bg-hairline-soft"
        >
          <ArrowLeft size={20} />
        </button>
      )}
      {title && <h1 className="h-page-title flex-1 truncate">{title}</h1>}
      {!title && <div className="flex-1" />}
      {right}
    </header>
  )
}
