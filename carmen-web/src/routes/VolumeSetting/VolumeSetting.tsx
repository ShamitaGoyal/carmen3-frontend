import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { Minus, Plus } from 'lucide-react'
import PageHeader from '../../components/PageHeader'
import { useUserConfigStore } from '../../store/userConfigStore'

const LEVELS = [0.2, 0.4, 0.6, 0.8, 1]

export default function VolumeSetting() {
  const navigate = useNavigate()
  const speechVolume = useUserConfigStore((s) => s.speechVolume)
  const setSpeechVolume = useUserConfigStore((s) => s.setSpeechVolume)
  const levelIndex = LEVELS.indexOf(speechVolume)

  function step(delta: number) {
    const next = Math.min(LEVELS.length - 1, Math.max(0, levelIndex + delta))
    setSpeechVolume(LEVELS[next])
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="Volume" onBack={() => navigate('/help')} />

      <main className="flex-1 flex flex-col items-center px-6 pt-8 gap-4 max-w-sm mx-auto w-full">
        <div className="flex items-center gap-4 w-full">
          <button
            aria-label="Decrease volume"
            onClick={() => step(-1)}
            className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center hover:bg-hairline-soft"
          >
            <Minus size={18} />
          </button>

          <div className="flex-1 flex items-end gap-1.5 h-24">
            {LEVELS.map((level, i) => (
              <button
                key={level}
                onClick={() => setSpeechVolume(level)}
                className={clsx('flex-1 rounded-sm transition-colors', i <= levelIndex ? 'bg-ink' : 'bg-hairline-soft')}
                style={{ height: `${((i + 1) / LEVELS.length) * 100}%` }}
                aria-label={`Volume level ${i + 1}`}
              />
            ))}
          </div>

          <button
            aria-label="Increase volume"
            onClick={() => step(1)}
            className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center hover:bg-hairline-soft"
          >
            <Plus size={18} />
          </button>
        </div>

        <div className="flex justify-between w-full h-caption">
          <span>Quietest</span>
          <span>Loudest</span>
        </div>
      </main>
    </div>
  )
}
