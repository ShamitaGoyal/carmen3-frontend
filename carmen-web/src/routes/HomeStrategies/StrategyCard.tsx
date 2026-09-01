import { CheckCircle2, PauseCircle, PlayCircle, Clock } from 'lucide-react'
import clsx from 'clsx'
import { formatStrategyName, strategyImageSrc } from '../../lib/format'
import type { StrategyListItem } from '../../lib/types'

const STATUS_ICON: Record<StrategyListItem['Status'], React.ReactNode> = {
  completed: <CheckCircle2 size={18} className="text-success" />,
  paused: <PauseCircle size={18} className="text-amber" />,
  in_progress: <PlayCircle size={18} className="text-teal-deep" />,
  not_started: <Clock size={18} className="text-ink-muted" />,
  skipped: <Clock size={18} className="text-ink-muted" />,
}

interface StrategyCardProps {
  item: StrategyListItem
  onClick: () => void
}

export default function StrategyCard({ item, onClick }: StrategyCardProps) {
  const completed = item.Status === 'completed'
  return (
    <button
      type="button"
      disabled={completed}
      onClick={onClick}
      className={clsx(
        'relative text-left rounded-xl border border-hairline bg-canvas shadow-card overflow-hidden transition-transform',
        completed ? 'opacity-70 cursor-default' : 'hover:-translate-y-0.5',
      )}
    >
      <div className="absolute top-2 left-2 h-caption inline-flex items-center gap-1 rounded-pill bg-canvas/90 px-2 py-0.5 border border-hairline">
        {item.Origin === 'user_selected' ? '👤 Your Selection' : '✨ Recommended'}
      </div>
      <div className="absolute top-2 right-2">{STATUS_ICON[item.Status]}</div>

      <img
        src={strategyImageSrc(item.Name)}
        alt=""
        className="w-full h-32 object-cover bg-sage"
        onError={(e) => {
          e.currentTarget.src = '/images/strategies/placeholder.svg'
        }}
      />
      <div className="p-3">
        <p className="h-card-title text-[15px]">{formatStrategyName(item.Name)}</p>
      </div>
    </button>
  )
}
