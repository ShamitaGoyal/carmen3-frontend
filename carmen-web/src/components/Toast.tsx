import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { CheckCircle2, XCircle } from 'lucide-react'

type ToastTone = 'success' | 'danger'

interface ToastMessage {
  id: number
  tone: ToastTone
  text: string
}

interface ToastContextValue {
  show: (text: string, tone?: ToastTone) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

/** This app only ever shows one message at a time (bottom-anchored, 3s auto-dismiss). */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()
  const idRef = useRef(0)

  const show = useCallback((text: string, tone: ToastTone = 'success') => {
    clearTimeout(timerRef.current)
    const id = ++idRef.current
    setToast({ id, tone, text })
    timerRef.current = setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current))
    }, 3000)
  }, [])

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {createPortal(
        <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center pointer-events-none px-4">
          {toast && (
            <div
              role="status"
              className={clsx(
                'pointer-events-auto flex items-center gap-2 rounded-pill px-5 py-3 shadow-card text-[14px] font-medium text-white',
                toast.tone === 'success' ? 'bg-success' : 'bg-danger',
              )}
            >
              {toast.tone === 'success' ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
              {toast.text}
            </div>
          )}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}
