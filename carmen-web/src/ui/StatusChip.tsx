import type { ReactNode } from 'react'
import clsx from 'clsx'
import { CheckCircle2, Circle, Lock, PauseCircle, PlayCircle } from 'lucide-react'

export type ChipTone = 'ready' | 'locked' | 'done' | 'progress' | 'paused'

const TONE_CLASSES: Record<ChipTone, string> = {
  ready: 'bg-amber-soft text-amber-ink border-amber',
  locked: 'bg-locked-bg text-locked-ink border-locked-line',
  done: 'bg-success-soft text-success border-success-line',
  progress: 'bg-sage text-teal-deep border-sage-line',
  paused: 'bg-amber-soft text-amber-ink border-amber',
}

const TONE_ICON: Record<ChipTone, ReactNode> = {
  ready: <Circle size={12} />,
  locked: <Lock size={12} />,
  done: <CheckCircle2 size={12} />,
  progress: <PlayCircle size={12} />,
  paused: <PauseCircle size={12} />,
}

/** Status is always icon + text + color together — never color alone. */
export default function StatusChip({ tone, label }: { tone: ChipTone; label: string }) {
  return (
    <span
      className={clsx(
        'h-caption inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1',
        TONE_CLASSES[tone],
      )}
    >
      {TONE_ICON[tone]}
      {label}
    </span>
  )
}
