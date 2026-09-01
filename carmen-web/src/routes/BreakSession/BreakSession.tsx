import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Volume2, VolumeX, Minus, Plus, ArrowLeft } from 'lucide-react'
import Card from '../../ui/Card'
import Button from '../../ui/Button'
import Modal from '../../components/Modal'
import { formatClock } from '../../lib/format'
import type { BreakNavContext } from '../../lib/types'

function resumeTarget(ctx: BreakNavContext): { path: string; state?: unknown } {
  if (ctx.origin === 'StrategyInteraction') {
    return {
      path: '/strategy-interaction',
      state: {
        section: ctx.section,
        type: ctx.type,
        strategyName: ctx.strategyName,
        strategyId: ctx.strategyId,
        reviewedDate: ctx.reviewedDate,
      },
    }
  }
  if (ctx.origin === 'HomeStrategies') return { path: '/home-strategies' }
  return { path: '/home' }
}

export default function BreakSession() {
  const { minutes } = useParams<{ minutes: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const ctx = (location.state as BreakNavContext) ?? { origin: 'Home' }

  const totalSeconds = (Number(minutes) || 5) * 60
  const [remaining, setRemaining] = useState(totalSeconds)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.6)
  const [timeUp, setTimeUp] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((s) => {
        if (s <= 1) {
          clearInterval(id)
          setTimeUp(true)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = muted ? 0 : volume
  }, [muted, volume])

  useEffect(() => {
    const audio = audioRef.current
    audio?.play().catch(() => {
      // autoplay may be blocked until a user gesture — the duration-picker click already unlocked it
    })
    return () => {
      audio?.pause()
    }
  }, [])

  function goBack() {
    audioRef.current?.pause()
    const target = resumeTarget(ctx)
    navigate(target.path, { state: target.state })
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      <audio ref={audioRef} src="/audio/break-track.mp3" loop />

      <header className="flex items-center gap-3 h-14 px-4 border-b border-hairline">
        <button
          aria-label="Back"
          onClick={goBack}
          className="w-9 h-9 -ml-2 flex items-center justify-center rounded-full hover:bg-hairline-soft"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="h-page-title">Break — {minutes} minutes</h1>
      </header>

      <div className="fixed right-3 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 bg-canvas border border-hairline rounded-pill shadow-card p-2">
        <button
          aria-label="Volume up"
          onClick={() => setVolume((v) => Math.min(1, v + 0.2))}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-hairline-soft"
        >
          <Plus size={16} />
        </button>
        <button
          aria-label={muted ? 'Unmute' : 'Mute'}
          onClick={() => setMuted((m) => !m)}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-hairline-soft"
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <button
          aria-label="Volume down"
          onClick={() => setVolume((v) => Math.max(0, v - 0.2))}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-hairline-soft"
        >
          <Minus size={16} />
        </button>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
        <Card className="px-10 py-8">
          <p className="font-mono text-[40px] tracking-wider text-ink">{formatClock(remaining)}</p>
        </Card>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          <Button variant="outline" fullWidth onClick={goBack}>
            Return to session
          </Button>
          <Button
            variant="outline"
            fullWidth
            onClick={() => {
              audioRef.current?.pause()
              navigate('/home-strategies')
            }}
          >
            Session Summary
          </Button>
        </div>
      </main>

      <Modal open={timeUp}>
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="h-card-title">Time’s up!</p>
          <p className="h-card-desc">Return to practice or continue with your break?</p>
          <div className="flex flex-col gap-2 w-full">
            <Button fullWidth onClick={goBack}>
              Return to practice
            </Button>
            <Button
              variant="outline"
              fullWidth
              onClick={() => {
                setTimeUp(false)
                setRemaining(totalSeconds)
              }}
            >
              Continue break
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
