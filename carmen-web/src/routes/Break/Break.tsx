import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import PageHeader from '../../components/PageHeader'
import Button from '../../ui/Button'
import { unlockAudio } from '../../lib/audioUnlock'
import type { BreakNavContext } from '../../lib/types'

const DURATIONS = [
  { minutes: 60, label: '1 hour' },
  { minutes: 30, label: '30 min' },
  { minutes: 10, label: '10 min' },
  { minutes: 5, label: '5 min' },
]

export default function Break() {
  const location = useLocation()
  const navigate = useNavigate()
  const [selected, setSelected] = useState<number | null>(null)
  const resumeContext = (location.state as BreakNavContext) ?? { origin: 'Home' }

  function startBreak() {
    if (selected === null) return
    unlockAudio()
    navigate(`/break-session/${selected}`, { state: resumeContext })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Break" onBack={() => navigate('/home')} />

      <main className="flex-1 flex flex-col items-center justify-center px-6 gap-8">
        <p className="h-body-muted text-center">How long would you like to take?</p>

        <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
          {DURATIONS.map((d) => (
            <button
              key={d.minutes}
              onClick={() => setSelected(d.minutes)}
              className={clsx(
                'h-20 rounded-xl border text-[17px] font-semibold transition-colors',
                selected === d.minutes
                  ? 'bg-ink text-canvas border-ink'
                  : 'bg-canvas text-ink border-hairline hover:bg-hairline-soft',
              )}
            >
              {d.label}
            </button>
          ))}
        </div>

        {selected !== null && (
          <Button size="lg" onClick={startBreak} className="fixed bottom-8 animate-slide-up-in">
            Start Break
          </Button>
        )}
      </main>
    </div>
  )
}
