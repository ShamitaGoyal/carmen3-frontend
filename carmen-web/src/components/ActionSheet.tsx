import { createPortal } from 'react-dom'
import clsx from 'clsx'

export interface ActionSheetAction {
  label: string
  onClick: () => void
  tone?: 'default' | 'danger'
}

interface ActionSheetProps {
  open: boolean
  title?: string
  actions: ActionSheetAction[]
  onCancel: () => void
}

/** Bottom sheet, slide-up transition — replaces `ion-action-sheet`. */
export default function ActionSheet({ open, title, actions, onCancel }: ActionSheetProps) {
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onCancel}>
      <div
        className="w-full max-w-md animate-slide-up-in rounded-t-xxl bg-canvas p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        onClick={(e) => e.stopPropagation()}
      >
        {title && <p className="h-caption text-center py-2">{title}</p>}
        <div className="rounded-lg overflow-hidden border border-hairline divide-y divide-hairline">
          {actions.map((action) => (
            <button
              key={action.label}
              onClick={action.onClick}
              className={clsx(
                'w-full h-14 text-[16px] font-medium bg-canvas hover:bg-hairline-soft',
                action.tone === 'danger' ? 'text-danger' : 'text-ink',
              )}
            >
              {action.label}
            </button>
          ))}
        </div>
        <button
          onClick={onCancel}
          className="mt-2 w-full h-14 rounded-lg text-[16px] font-semibold text-ink bg-hairline-soft"
        >
          Cancel
        </button>
      </div>
    </div>,
    document.body,
  )
}
