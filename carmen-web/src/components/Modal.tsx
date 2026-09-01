import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import Spinner from './Spinner'

interface ModalProps {
  open: boolean
  children: ReactNode
  onClose?: () => void
}

/** Overlay + centered box — replaces `ion-modal`. */
export default function Modal({ open, children, onClose }: ModalProps) {
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-sm rounded-xl bg-canvas border border-hairline shadow-card p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
      {onClose && <button aria-label="Close" className="absolute inset-0 -z-10" onClick={onClose} />}
    </div>,
    document.body,
  )
}

/** Full-screen blocking loading overlay — replaces `ion-loading`. */
export function LoadingOverlay({ open, message }: { open: boolean; message: string }) {
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/90">
      <Spinner message={message} size={36} />
    </div>,
    document.body,
  )
}
